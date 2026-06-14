package main

import (
	"log/slog"
	"net/http"
	"os"
	"path/filepath"

	"pos-bakery/backend/app"
)

func main() {
	logger := slog.New(slog.NewTextHandler(os.Stdout, nil))
	dataFile := dataFilePath()
	address := listenAddress()

	store, err := app.NewStore(dataFile)
	if err != nil {
		logger.Error("initialize store", "error", err)
		os.Exit(1)
	}

	server := &http.Server{
		Addr:    address,
		Handler: app.NewHandler(store, logger).Routes(),
	}
	logger.Info("POS Bakery API listening", "address", address, "data_file", dataFile)
	if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		logger.Error("server stopped", "error", err)
		os.Exit(1)
	}
}

func listenAddress() string {
	if port := os.Getenv("PORT"); port != "" {
		return ":" + port
	}
	return envOrDefault("ADDRESS", ":8080")
}

func dataFilePath() string {
	if path := os.Getenv("DATA_FILE"); path != "" {
		return path
	}
	if os.Getenv("VERCEL") == "1" {
		return filepath.Join(os.TempDir(), "pos-bakery", "store.json")
	}
	return "data/store.json"
}

func envOrDefault(key string, fallback string) string {
	if value := os.Getenv(key); value != "" {
		return value
	}
	return fallback
}
