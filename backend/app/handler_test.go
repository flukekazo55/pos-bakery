package app

import (
	"bytes"
	"encoding/json"
	"io"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"testing"
)

func TestCreateOrderUsesCatalogPrice(t *testing.T) {
	handler := testHandler(t)
	body := `{
		"items":[{"id":"p1","name":"tampered","nameEn":"tampered","price":1,"quantity":2}],
		"payment":{"method":"cash","tendered":200,"change":199}
	}`
	request := httptest.NewRequest(http.MethodPost, "/api/v1/orders", bytes.NewBufferString(body))
	recorder := httptest.NewRecorder()

	handler.ServeHTTP(recorder, request)

	if recorder.Code != http.StatusCreated {
		t.Fatalf("expected status %d, got %d: %s", http.StatusCreated, recorder.Code, recorder.Body.String())
	}
	var response APIResponse[Order]
	if err := json.Unmarshal(recorder.Body.Bytes(), &response); err != nil {
		t.Fatal(err)
	}
	if response.Data == nil || response.Data.Total != 90 {
		t.Fatalf("expected server-calculated total 90, got %#v", response.Data)
	}
	if response.Data.Payment.Change != 110 {
		t.Fatalf("expected server-calculated change 110, got %d", response.Data.Payment.Change)
	}
}

func TestLoginRejectsInvalidPIN(t *testing.T) {
	handler := testHandler(t)
	request := httptest.NewRequest(http.MethodPost, "/api/v1/auth/pin", bytes.NewBufferString(`{"pin":"12"}`))
	recorder := httptest.NewRecorder()

	handler.ServeHTTP(recorder, request)

	if recorder.Code != http.StatusBadRequest {
		t.Fatalf("expected status %d, got %d", http.StatusBadRequest, recorder.Code)
	}
}

func TestCreateProduct(t *testing.T) {
	handler := testHandler(t)
	body := `{"id":"","categoryId":"classic","name":"เปี๊ยะใหม่","nameEn":"New Pia","price":80,"tint":1,"soldOut":false}`
	request := httptest.NewRequest(http.MethodPost, "/api/v1/products", bytes.NewBufferString(body))
	recorder := httptest.NewRecorder()

	handler.ServeHTTP(recorder, request)

	if recorder.Code != http.StatusCreated {
		t.Fatalf("expected status %d, got %d: %s", http.StatusCreated, recorder.Code, recorder.Body.String())
	}
	var response APIResponse[Product]
	if err := json.Unmarshal(recorder.Body.Bytes(), &response); err != nil {
		t.Fatal(err)
	}
	if response.Data == nil || response.Data.ID == "" {
		t.Fatalf("expected generated product id, got %#v", response.Data)
	}
}

func TestCORSAllowsConfiguredVercelPreviewOrigin(t *testing.T) {
	t.Setenv("ALLOWED_ORIGINS", "https://pos-bakery.vercel.app,https://*.vercel.app")
	handler := testHandler(t)
	request := httptest.NewRequest(http.MethodOptions, "/api/v1/catalog", nil)
	request.Header.Set("Origin", "https://pos-bakery-git-main-team.vercel.app")
	recorder := httptest.NewRecorder()

	handler.ServeHTTP(recorder, request)

	if recorder.Code != http.StatusNoContent {
		t.Fatalf("expected status %d, got %d", http.StatusNoContent, recorder.Code)
	}
	if origin := recorder.Header().Get("Access-Control-Allow-Origin"); origin != request.Header.Get("Origin") {
		t.Fatalf("expected allowed origin %q, got %q", request.Header.Get("Origin"), origin)
	}
}

func testHandler(t *testing.T) http.Handler {
	t.Helper()
	store, err := NewStore(filepath.Join(t.TempDir(), "store.json"))
	if err != nil {
		t.Fatal(err)
	}
	logger := slog.New(slog.NewTextHandler(io.Discard, nil))
	return NewHandler(store, logger).Routes()
}
