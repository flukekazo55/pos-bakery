package main

import (
	"os"
	"path/filepath"
	"testing"
)

func TestListenAddressUsesVercelPort(t *testing.T) {
	t.Setenv("PORT", "3210")
	t.Setenv("ADDRESS", ":8080")

	if address := listenAddress(); address != ":3210" {
		t.Fatalf("expected :3210, got %q", address)
	}
}

func TestDataFileUsesTemporaryStorageOnVercel(t *testing.T) {
	t.Setenv("VERCEL", "1")
	t.Setenv("DATA_FILE", "")

	expected := filepath.Join(os.TempDir(), "pos-bakery", "store.json")
	if path := dataFilePath(); path != expected {
		t.Fatalf("expected %q, got %q", expected, path)
	}
}
