package app

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"path/filepath"
	"slices"
	"sync"
	"time"
)

var (
	errNotFound      = errors.New("not found")
	errInvalidOrder  = errors.New("invalid order")
	errSoldOut       = errors.New("product is sold out")
	errAlreadyVoided = errors.New("order is already voided")
)

type Store struct {
	mu       sync.RWMutex
	filePath string
	data     persistedData
}

func NewStore(filePath string) (*Store, error) {
	store := &Store{filePath: filePath}
	if err := store.load(); err != nil {
		return nil, err
	}
	return store, nil
}

func (s *Store) Catalog() Catalog {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return Catalog{
		Categories: slices.Clone(s.data.Categories),
		Products:   slices.Clone(s.data.Products),
	}
}

func (s *Store) Orders() []Order {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return slices.Clone(s.data.Orders)
}

func (s *Store) UpdateProduct(id string, product Product) (Product, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	if product.Price <= 0 || product.Name == "" || product.NameEn == "" {
		return Product{}, fmt.Errorf("%w: product fields are required", errInvalidOrder)
	}
	for index := range s.data.Products {
		if s.data.Products[index].ID != id {
			continue
		}
		product.ID = id
		s.data.Products[index] = product
		if err := s.persistLocked(); err != nil {
			return Product{}, err
		}
		return product, nil
	}
	return Product{}, errNotFound
}

func (s *Store) CreateProduct(product Product) (Product, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	if product.Price <= 0 || product.Name == "" || product.NameEn == "" {
		return Product{}, fmt.Errorf("%w: product fields are required", errInvalidOrder)
	}
	categoryExists := false
	for _, category := range s.data.Categories {
		if category.ID == product.CategoryID && category.ID != "all" {
			categoryExists = true
			break
		}
	}
	if !categoryExists {
		return Product{}, fmt.Errorf("%w: category does not exist", errInvalidOrder)
	}
	for candidate := len(s.data.Products) + 1; ; candidate++ {
		product.ID = fmt.Sprintf("p%d", candidate)
		if !slices.ContainsFunc(s.data.Products, func(existing Product) bool {
			return existing.ID == product.ID
		}) {
			break
		}
	}
	s.data.Products = append(s.data.Products, product)
	if err := s.persistLocked(); err != nil {
		return Product{}, err
	}
	return product, nil
}

func (s *Store) CreateOrder(request CreateOrderRequest, now time.Time) (Order, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	if len(request.Items) == 0 {
		return Order{}, fmt.Errorf("%w: cart is empty", errInvalidOrder)
	}
	if request.Payment.Method != "cash" && request.Payment.Method != "transfer" {
		return Order{}, fmt.Errorf("%w: unsupported payment method", errInvalidOrder)
	}

	productByID := make(map[string]Product, len(s.data.Products))
	for _, product := range s.data.Products {
		productByID[product.ID] = product
	}

	items := make([]CartLine, 0, len(request.Items))
	total := 0
	itemCount := 0
	for _, requested := range request.Items {
		product, ok := productByID[requested.ID]
		if !ok {
			return Order{}, fmt.Errorf("%w: product %s", errNotFound, requested.ID)
		}
		if product.SoldOut {
			return Order{}, fmt.Errorf("%w: %s", errSoldOut, product.Name)
		}
		if requested.Quantity < 1 || requested.Quantity > 99 {
			return Order{}, fmt.Errorf("%w: quantity must be between 1 and 99", errInvalidOrder)
		}
		line := CartLine{
			ID:       product.ID,
			Name:     product.Name,
			NameEn:   product.NameEn,
			Price:    product.Price,
			Quantity: requested.Quantity,
		}
		items = append(items, line)
		total += product.Price * requested.Quantity
		itemCount += requested.Quantity
	}

	payment := request.Payment
	if payment.Method == "cash" && payment.Tendered < total {
		return Order{}, fmt.Errorf("%w: cash tendered is insufficient", errInvalidOrder)
	}
	if payment.Method == "transfer" {
		payment.Tendered = total
	}
	payment.Change = payment.Tendered - total

	order := Order{
		ID:        s.data.NextID,
		CreatedAt: now,
		Time:      now.Format("15:04"),
		ItemCount: itemCount,
		Total:     total,
		Method:    payment.Method,
		Items:     items,
		Payment:   payment,
	}
	s.data.NextID++
	s.data.Orders = append([]Order{order}, s.data.Orders...)
	if err := s.persistLocked(); err != nil {
		return Order{}, err
	}
	return order, nil
}

func (s *Store) VoidOrder(id int) (Order, error) {
	s.mu.Lock()
	defer s.mu.Unlock()

	for index := range s.data.Orders {
		if s.data.Orders[index].ID != id {
			continue
		}
		if s.data.Orders[index].Voided {
			return Order{}, errAlreadyVoided
		}
		s.data.Orders[index].Voided = true
		if err := s.persistLocked(); err != nil {
			return Order{}, err
		}
		return s.data.Orders[index], nil
	}
	return Order{}, errNotFound
}

func (s *Store) load() error {
	content, err := os.ReadFile(s.filePath)
	if errors.Is(err, os.ErrNotExist) {
		s.data = seedData()
		return s.persistLocked()
	}
	if err != nil {
		return fmt.Errorf("read data file: %w", err)
	}
	if err := json.Unmarshal(content, &s.data); err != nil {
		return fmt.Errorf("decode data file: %w", err)
	}
	if s.data.NextID == 0 {
		s.data.NextID = 1043
	}
	for index := range s.data.Products {
		if s.data.Products[index].ImageURL == "" {
			s.data.Products[index].ImageURL = productImageURL(s.data.Products[index].ID)
		}
	}
	return nil
}

func (s *Store) persistLocked() error {
	if err := os.MkdirAll(filepath.Dir(s.filePath), 0o755); err != nil {
		return fmt.Errorf("create data directory: %w", err)
	}
	content, err := json.MarshalIndent(s.data, "", "  ")
	if err != nil {
		return fmt.Errorf("encode data: %w", err)
	}
	if err := os.WriteFile(s.filePath, content, 0o600); err != nil {
		return fmt.Errorf("write data: %w", err)
	}
	return nil
}

func seedData() persistedData {
	return persistedData{
		Categories: []Category{
			{ID: "all", Label: "ทั้งหมด", LabelEn: "All"},
			{ID: "cake", Label: "เค้ก", LabelEn: "Cakes"},
			{ID: "pastry", Label: "เพสตรี้", LabelEn: "Pastry"},
			{ID: "cookie", Label: "คุกกี้", LabelEn: "Cookies"},
			{ID: "bread", Label: "ขนมปัง", LabelEn: "Bread"},
			{ID: "drink", Label: "เครื่องดื่ม", LabelEn: "Drinks"},
		},
		Products: []Product{
			{ID: "p1", CategoryID: "cake", Name: "เค้กส้มยูซุ", NameEn: "Yuzu Cake", Price: 85, Badge: "ขายดี", ImageURL: productImageURL("p1"), Tint: 0},
			{ID: "p2", CategoryID: "cake", Name: "ช็อกโกแลตลาวา", NameEn: "Chocolate Lava", Price: 95, ImageURL: productImageURL("p2"), Tint: 1},
			{ID: "p3", CategoryID: "cake", Name: "ชีสเค้กญี่ปุ่น", NameEn: "Japanese Cheesecake", Price: 75, ImageURL: productImageURL("p3"), Tint: 2},
			{ID: "p4", CategoryID: "cake", Name: "เรดเวลเวท", NameEn: "Red Velvet", Price: 90, ImageURL: productImageURL("p4"), Tint: 0},
			{ID: "p5", CategoryID: "pastry", Name: "ครัวซองต์เนย", NameEn: "Butter Croissant", Price: 55, Badge: "ใหม่", ImageURL: productImageURL("p5"), Tint: 1},
			{ID: "p6", CategoryID: "pastry", Name: "แพนโอช็อกโกแลต", NameEn: "Pain au Chocolat", Price: 60, ImageURL: productImageURL("p6"), Tint: 1},
			{ID: "p7", CategoryID: "pastry", Name: "เดนิชบลูเบอร์รี", NameEn: "Blueberry Danish", Price: 58, ImageURL: productImageURL("p7"), Tint: 3},
			{ID: "p8", CategoryID: "pastry", Name: "อบเชยโรล", NameEn: "Cinnamon Roll", Price: 52, ImageURL: productImageURL("p8"), Tint: 1},
			{ID: "p9", CategoryID: "cookie", Name: "คุกกี้ช็อกชิป", NameEn: "Choc Chip Cookie", Price: 35, ImageURL: productImageURL("p9"), Tint: 1},
			{ID: "p10", CategoryID: "cookie", Name: "มาการองรวม", NameEn: "Macaron (mixed)", Price: 45, Badge: "ขายดี", ImageURL: productImageURL("p10"), Tint: 0},
			{ID: "p11", CategoryID: "cookie", Name: "บราวนี่ฟัดจ์", NameEn: "Fudge Brownie", Price: 42, ImageURL: productImageURL("p11"), Tint: 1, SoldOut: true},
			{ID: "p12", CategoryID: "cookie", Name: "ชอร์ตเบรด", NameEn: "Shortbread", Price: 30, ImageURL: productImageURL("p12"), Tint: 2},
			{ID: "p13", CategoryID: "bread", Name: "ซาวร์โดว์", NameEn: "Sourdough Loaf", Price: 70, ImageURL: productImageURL("p13"), Tint: 1},
			{ID: "p14", CategoryID: "bread", Name: "บริยอช", NameEn: "Brioche", Price: 48, ImageURL: productImageURL("p14"), Tint: 0},
			{ID: "p15", CategoryID: "drink", Name: "อเมริกาโน่เย็น", NameEn: "Iced Americano", Price: 50, ImageURL: productImageURL("p15"), Tint: 2},
			{ID: "p16", CategoryID: "drink", Name: "มัทฉะลาเต้", NameEn: "Matcha Latte", Price: 65, Badge: "ขายดี", ImageURL: productImageURL("p16"), Tint: 2},
		},
		Orders: []Order{
			seedOrder(1042, "14:31", 3, 245, "cash"),
			seedOrder(1041, "14:08", 1, 95, "transfer"),
			seedOrder(1040, "13:52", 5, 410, "cash"),
			seedOrder(1039, "13:30", 2, 120, "transfer"),
			seedOrder(1038, "13:11", 4, 288, "cash"),
			seedOrder(1037, "12:46", 2, 150, "cash"),
		},
		NextID: 1043,
	}
}

func productImageURL(id string) string {
	images := map[string]string{
		"p1":  "/assets/products/p1-yuzu-cake.jpg",
		"p2":  "/assets/products/p2-chocolate-lava.jpg",
		"p3":  "/assets/products/p3-japanese-cheesecake.jpg",
		"p4":  "/assets/products/p4-red-velvet.jpg",
		"p5":  "/assets/products/p5-butter-croissant.jpg",
		"p6":  "/assets/products/p6-pain-au-chocolat.jpg",
		"p7":  "/assets/products/p7-blueberry-danish.jpg",
		"p8":  "/assets/products/p8-cinnamon-roll.jpg",
		"p9":  "/assets/products/p9-choc-chip-cookie.jpg",
		"p10": "/assets/products/p10-mixed-macarons.jpg",
		"p11": "/assets/products/p11-fudge-brownie.jpg",
		"p12": "/assets/products/p12-shortbread.jpg",
		"p13": "/assets/products/p13-sourdough.jpg",
		"p14": "/assets/products/p14-brioche.jpg",
		"p15": "/assets/products/p15-iced-americano.jpg",
		"p16": "/assets/products/p16-matcha-latte.jpg",
	}
	return images[id]
}

func seedOrder(id int, displayTime string, items int, total int, method string) Order {
	return Order{
		ID:        id,
		CreatedAt: time.Now(),
		Time:      displayTime,
		ItemCount: items,
		Total:     total,
		Method:    method,
		Items:     []CartLine{},
		Payment:   Payment{Method: method, Tendered: total},
	}
}
