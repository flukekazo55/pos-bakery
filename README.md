# POS Bakery

The deployable applications are separated into:

```text
frontend/  Angular 18 + NgRx
backend/   Go net/http API
```

The remaining root files are the original design handoff and UI references.

## Local development

Backend:

```powershell
cd backend
go run .
```

Frontend:

```powershell
cd frontend
npm install
npm start
```

Open `http://localhost:4200`. Any four-digit PIN is accepted.

## Vercel deployment

Deploy this repository as two Vercel projects:

1. Backend project: set Root Directory to `backend`.
2. Initially set backend `ALLOWED_ORIGINS` to `https://*.vercel.app`.
3. Frontend project: set Root Directory to `frontend`.
4. Set frontend `API_URL` to the deployed backend URL.
5. After the frontend deploys, narrow `ALLOWED_ORIGINS` to its exact URL.

Each folder contains its own `vercel.json`, `.env.example`, and deployment
README.

The backend's local JSON store is not durable on Vercel Functions. The Vercel
configuration runs it in demo mode using `/tmp`; production deployments require
a durable database.
