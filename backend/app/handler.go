package app

import (
	"encoding/json"
	"errors"
	"log/slog"
	"net/http"
	"os"
	"strconv"
	"strings"
	"time"
)

type Handler struct {
	store          *Store
	location       *time.Location
	logger         *slog.Logger
	allowedOrigins []string
}

func NewHandler(store *Store, logger *slog.Logger) *Handler {
	location, err := time.LoadLocation("Asia/Bangkok")
	if err != nil {
		location = time.FixedZone("ICT", 7*60*60)
	}
	return &Handler{
		store:          store,
		location:       location,
		logger:         logger,
		allowedOrigins: configuredOrigins(),
	}
}

func (h *Handler) Routes() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /healthz", h.health)
	mux.HandleFunc("POST /api/v1/auth/pin", h.login)
	mux.HandleFunc("GET /api/v1/catalog", h.catalog)
	mux.HandleFunc("POST /api/v1/products", h.createProduct)
	mux.HandleFunc("PUT /api/v1/products/{id}", h.updateProduct)
	mux.HandleFunc("GET /api/v1/orders", h.orders)
	mux.HandleFunc("POST /api/v1/orders", h.createOrder)
	mux.HandleFunc("POST /api/v1/orders/{id}/void", h.voidOrder)
	return h.cors(h.logging(mux))
}

func (h *Handler) health(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, APIResponse[map[string]string]{
		Data: &map[string]string{"status": "ok"},
	})
}

func (h *Handler) login(w http.ResponseWriter, r *http.Request) {
	var request LoginRequest
	if !decodeJSON(w, r, &request) {
		return
	}
	if len(request.PIN) != 4 {
		writeError(w, http.StatusBadRequest, "PIN must contain 4 digits")
		return
	}
	for _, digit := range request.PIN {
		if digit < '0' || digit > '9' {
			writeError(w, http.StatusBadRequest, "PIN must contain only digits")
			return
		}
	}
	seller := Seller{
		ID:     "seller-1",
		Name:   "มะลิ ใจดี",
		NameEn: "Mali Jaidee",
		Role:   "พนักงานขาย",
	}
	writeJSON(w, http.StatusOK, APIResponse[Seller]{
		Message: "login successful",
		Data:    &seller,
	})
}

func (h *Handler) catalog(w http.ResponseWriter, _ *http.Request) {
	catalog := h.store.Catalog()
	writeJSON(w, http.StatusOK, APIResponse[Catalog]{Data: &catalog})
}

func (h *Handler) updateProduct(w http.ResponseWriter, r *http.Request) {
	var product Product
	if !decodeJSON(w, r, &product) {
		return
	}
	updated, err := h.store.UpdateProduct(r.PathValue("id"), product)
	if err != nil {
		h.writeStoreError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, APIResponse[Product]{
		Message: "product updated",
		Data:    &updated,
	})
}

func (h *Handler) createProduct(w http.ResponseWriter, r *http.Request) {
	var product Product
	if !decodeJSON(w, r, &product) {
		return
	}
	created, err := h.store.CreateProduct(product)
	if err != nil {
		h.writeStoreError(w, err)
		return
	}
	writeJSON(w, http.StatusCreated, APIResponse[Product]{
		Message: "product created",
		Data:    &created,
	})
}

func (h *Handler) orders(w http.ResponseWriter, _ *http.Request) {
	orders := h.store.Orders()
	writeJSON(w, http.StatusOK, APIResponse[[]Order]{Data: &orders})
}

func (h *Handler) createOrder(w http.ResponseWriter, r *http.Request) {
	var request CreateOrderRequest
	if !decodeJSON(w, r, &request) {
		return
	}
	order, err := h.store.CreateOrder(request, time.Now().In(h.location))
	if err != nil {
		h.writeStoreError(w, err)
		return
	}
	writeJSON(w, http.StatusCreated, APIResponse[Order]{
		Message: "order created",
		Data:    &order,
	})
}

func (h *Handler) voidOrder(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.Atoi(r.PathValue("id"))
	if err != nil {
		writeError(w, http.StatusBadRequest, "invalid order id")
		return
	}
	order, err := h.store.VoidOrder(id)
	if err != nil {
		h.writeStoreError(w, err)
		return
	}
	writeJSON(w, http.StatusOK, APIResponse[Order]{
		Message: "order voided",
		Data:    &order,
	})
}

func (h *Handler) writeStoreError(w http.ResponseWriter, err error) {
	switch {
	case errors.Is(err, errNotFound):
		writeError(w, http.StatusNotFound, err.Error())
	case errors.Is(err, errAlreadyVoided):
		writeError(w, http.StatusConflict, err.Error())
	case errors.Is(err, errInvalidOrder), errors.Is(err, errSoldOut):
		writeError(w, http.StatusBadRequest, err.Error())
	default:
		h.logger.Error("store operation failed", "error", err)
		writeError(w, http.StatusInternalServerError, "internal server error")
	}
}

func (h *Handler) cors(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		origin := r.Header.Get("Origin")
		if h.originAllowed(origin) {
			w.Header().Set("Access-Control-Allow-Origin", origin)
			w.Header().Set("Vary", "Origin")
			w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
			w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")
		}
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func configuredOrigins() []string {
	raw := os.Getenv("ALLOWED_ORIGINS")
	if raw == "" {
		return []string{
			"http://localhost:4200",
			"http://127.0.0.1:4200",
		}
	}
	origins := strings.Split(raw, ",")
	result := make([]string, 0, len(origins))
	for _, origin := range origins {
		if trimmed := strings.TrimSpace(origin); trimmed != "" {
			result = append(result, strings.TrimRight(trimmed, "/"))
		}
	}
	return result
}

func (h *Handler) originAllowed(origin string) bool {
	if origin == "" {
		return false
	}
	for _, allowed := range h.allowedOrigins {
		if allowed == origin {
			return true
		}
		if strings.HasPrefix(allowed, "https://*.") {
			suffix := strings.TrimPrefix(allowed, "https://*")
			if strings.HasPrefix(origin, "https://") &&
				strings.HasSuffix(origin, suffix) {
				return true
			}
		}
	}
	return false
}

func (h *Handler) logging(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		started := time.Now()
		next.ServeHTTP(w, r)
		h.logger.Info("request",
			"method", r.Method,
			"path", r.URL.Path,
			"duration", time.Since(started).String(),
		)
	})
}

func decodeJSON(w http.ResponseWriter, r *http.Request, destination any) bool {
	decoder := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20))
	decoder.DisallowUnknownFields()
	if err := decoder.Decode(destination); err != nil {
		writeError(w, http.StatusBadRequest, "invalid JSON body")
		return false
	}
	return true
}

func writeJSON[T any](w http.ResponseWriter, status int, response APIResponse[T]) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	if err := json.NewEncoder(w).Encode(response); err != nil {
		slog.Error("encode response", "error", err)
	}
}

func writeError(w http.ResponseWriter, status int, message string) {
	writeJSON(w, status, APIResponse[struct{}]{
		Error: strings.TrimSpace(message),
	})
}
