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

const currentCatalogVersion = 2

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
	if s.data.CatalogVersion < currentCatalogVersion {
		s.data.Categories, s.data.Products = khanomPiaCatalog()
		s.data.CatalogVersion = currentCatalogVersion
		return s.persistLocked()
	}
	changed := false
	for index := range s.data.Products {
		if s.data.Products[index].ImageURL == "" {
			s.data.Products[index].ImageURL = productImageURL(s.data.Products[index].ID)
			changed = true
		}
	}
	if changed {
		return s.persistLocked()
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
	categories, products := khanomPiaCatalog()
	return persistedData{
		CatalogVersion: currentCatalogVersion,
		Categories:     categories,
		Products:       products,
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

func khanomPiaCatalog() ([]Category, []Product) {
	categories := []Category{
		{ID: "all", Label: "ทั้งหมด", LabelEn: "All"},
		{ID: "classic", Label: "คลาสสิก", LabelEn: "Classic"},
		{ID: "salted-egg", Label: "ไข่เค็ม", LabelEn: "Salted egg"},
		{ID: "thai-flavour", Label: "รสไทย", LabelEn: "Thai flavours"},
		{ID: "premium", Label: "พรีเมียม", LabelEn: "Premium"},
	}
	products := []Product{
		{ID: "p1", CategoryID: "classic", Name: "เปี๊ยะถั่วเขียว", NameEn: "Mung Bean Pia", Price: 45, Badge: "ขายดี", ImageURL: productImageURL("p1"), Tint: 0},
		{ID: "p2", CategoryID: "salted-egg", Name: "เปี๊ยะถั่วไข่เค็ม", NameEn: "Mung Bean Salted Egg", Price: 60, Badge: "ขายดี", ImageURL: productImageURL("p2"), Tint: 1},
		{ID: "p3", CategoryID: "classic", Name: "เปี๊ยะงาดำ", NameEn: "Black Sesame Pia", Price: 50, ImageURL: productImageURL("p3"), Tint: 2},
		{ID: "p4", CategoryID: "thai-flavour", Name: "เปี๊ยะเผือก", NameEn: "Taro Pia", Price: 50, ImageURL: productImageURL("p4"), Tint: 3},
		{ID: "p5", CategoryID: "premium", Name: "เปี๊ยะทุเรียน", NameEn: "Durian Pia", Price: 70, Badge: "พรีเมียม", ImageURL: productImageURL("p5"), Tint: 1},
		{ID: "p6", CategoryID: "classic", Name: "เปี๊ยะเม็ดบัว", NameEn: "Lotus Seed Pia", Price: 55, ImageURL: productImageURL("p6"), Tint: 1},
		{ID: "p7", CategoryID: "classic", Name: "เปี๊ยะถั่วแดง", NameEn: "Red Bean Pia", Price: 50, ImageURL: productImageURL("p7"), Tint: 0},
		{ID: "p8", CategoryID: "thai-flavour", Name: "เปี๊ยะใบเตย", NameEn: "Pandan Pia", Price: 50, ImageURL: productImageURL("p8"), Tint: 2},
		{ID: "p9", CategoryID: "premium", Name: "เปี๊ยะธัญพืช", NameEn: "Mixed Nuts Pia", Price: 65, ImageURL: productImageURL("p9"), Tint: 1},
		{ID: "p10", CategoryID: "premium", Name: "เปี๊ยะคัสตาร์ด", NameEn: "Custard Pia", Price: 55, Badge: "ใหม่", ImageURL: productImageURL("p10"), Tint: 0},
		{ID: "p11", CategoryID: "thai-flavour", Name: "เปี๊ยะชาไทย", NameEn: "Thai Tea Pia", Price: 55, ImageURL: productImageURL("p11"), Tint: 1},
		{ID: "p12", CategoryID: "thai-flavour", Name: "เปี๊ยะกาแฟ", NameEn: "Coffee Pia", Price: 55, ImageURL: productImageURL("p12"), Tint: 1},
		{ID: "p13", CategoryID: "classic", Name: "เปี๊ยะจิ๋วถั่วเขียว", NameEn: "Mini Mung Bean Pia", Price: 40, ImageURL: productImageURL("p13"), Tint: 1},
		{ID: "p14", CategoryID: "salted-egg", Name: "เปี๊ยะจิ๋วไข่เค็ม", NameEn: "Mini Salted Egg Pia", Price: 55, ImageURL: productImageURL("p14"), Tint: 0},
		{ID: "p15", CategoryID: "thai-flavour", Name: "เปี๊ยะมันม่วง", NameEn: "Purple Sweet Potato Pia", Price: 55, Badge: "ใหม่", ImageURL: productImageURL("p15"), Tint: 2},
		{ID: "p16", CategoryID: "thai-flavour", Name: "เปี๊ยะมะพร้าวอ่อน", NameEn: "Young Coconut Pia", Price: 60, Badge: "ขายดี", ImageURL: productImageURL("p16"), Tint: 2},
	}
	return categories, products
}

func productImageURL(id string) string {
	images := map[string]string{
		"p1":  "/assets/products/p1-mung-bean.jpg",
		"p2":  "/assets/products/p2-mung-bean-salted-egg.jpg",
		"p3":  "/assets/products/p3-black-sesame.jpg",
		"p4":  "/assets/products/p4-taro.jpg",
		"p5":  "/assets/products/p5-durian.jpg",
		"p6":  "/assets/products/p6-lotus-seed.jpg",
		"p7":  "/assets/products/p7-red-bean.jpg",
		"p8":  "/assets/products/p8-pandan.jpg",
		"p9":  "/assets/products/p9-mixed-nuts.jpg",
		"p10": "/assets/products/p10-custard.jpg",
		"p11": "/assets/products/p11-thai-tea.jpg",
		"p12": "/assets/products/p12-coffee.jpg",
		"p13": "/assets/products/p13-mini-mung-bean.jpg",
		"p14": "/assets/products/p14-mini-salted-egg.jpg",
		"p15": "/assets/products/p15-purple-sweet-potato.jpg",
		"p16": "/assets/products/p16-young-coconut.jpg",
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
