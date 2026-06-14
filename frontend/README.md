# POS Bakery Frontend

Angular 18 module-based application using NgRx.

## Local development

```powershell
npm install
npm start
```

The local API defaults to `http://localhost:8080`. Override it before starting:

```powershell
$env:API_URL="https://your-api.example.com"
npm start
```

## Deploy to Vercel

Create a Vercel project with this folder as its **Root Directory**:

```text
frontend
```

Add this environment variable for Production, Preview, and Development:

```text
API_URL=https://your-backend-project.vercel.app
```

Vercel uses `vercel.json` to build Angular and rewrite client-side routes to
`index.html`.

Presentation photography for the khanom pia catalog is stored under
`public/assets/products/`. The generated contact sheet is retained there as a
source reference.
