package app

import "time"

type APIResponse[T any] struct {
	Message string `json:"message,omitempty"`
	Data    *T     `json:"data,omitempty"`
	Error   string `json:"error,omitempty"`
}

type Seller struct {
	ID     string `json:"id"`
	Name   string `json:"name"`
	NameEn string `json:"nameEn"`
	Role   string `json:"role"`
}

type Category struct {
	ID      string `json:"id"`
	Label   string `json:"label"`
	LabelEn string `json:"labelEn"`
}

type Product struct {
	ID         string `json:"id"`
	CategoryID string `json:"categoryId"`
	Name       string `json:"name"`
	NameEn     string `json:"nameEn"`
	Price      int    `json:"price"`
	Badge      string `json:"badge,omitempty"`
	ImageURL   string `json:"imageUrl,omitempty"`
	Tint       int    `json:"tint"`
	SoldOut    bool   `json:"soldOut"`
}

type CartLine struct {
	ID       string `json:"id"`
	Name     string `json:"name"`
	NameEn   string `json:"nameEn"`
	Price    int    `json:"price"`
	Quantity int    `json:"quantity"`
}

type Payment struct {
	Method   string `json:"method"`
	Tendered int    `json:"tendered"`
	Change   int    `json:"change"`
}

type Order struct {
	ID        int        `json:"id"`
	CreatedAt time.Time  `json:"createdAt"`
	Time      string     `json:"time"`
	ItemCount int        `json:"itemCount"`
	Total     int        `json:"total"`
	Method    string     `json:"method"`
	Items     []CartLine `json:"items"`
	Payment   Payment    `json:"payment"`
	Voided    bool       `json:"voided"`
}

type Catalog struct {
	Categories []Category `json:"categories"`
	Products   []Product  `json:"products"`
}

type CreateOrderRequest struct {
	Items   []CartLine `json:"items"`
	Payment Payment    `json:"payment"`
}

type LoginRequest struct {
	PIN string `json:"pin"`
}

type persistedData struct {
	CatalogVersion int        `json:"catalogVersion"`
	Categories     []Category `json:"categories"`
	Products       []Product  `json:"products"`
	Orders         []Order    `json:"orders"`
	NextID         int        `json:"nextId"`
}
