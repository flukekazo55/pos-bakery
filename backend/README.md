# POS Bakery Backend

Go `net/http` API for the POS Bakery frontend.

## Local development

```powershell
go run .
```

Running only the entry file is also supported:

```powershell
go run main.go
```

Optional environment variables:

```text
ADDRESS=:8080
DATA_FILE=data/store.json
ALLOWED_ORIGINS=http://localhost:4200
```

## Deploy to Vercel

Create a Vercel project with this folder as its **Root Directory**:

```text
backend
```

For the first deployment, allow the frontend preview domain:

```text
ALLOWED_ORIGINS=https://*.vercel.app
```

After the frontend has a stable production URL, narrow the value:

```text
ALLOWED_ORIGINS=https://your-frontend-project.vercel.app
```

Multiple origins are comma-separated.

Vercel supplies `PORT`; the server reads it automatically.

## Persistence on Vercel

Local development persists data to `data/store.json`. Vercel Functions have a
read-only filesystem with temporary `/tmp` storage, so the included Vercel
fallback is suitable only for demos and resets when the function instance is
replaced. Connect a durable database before using this POS in production.
