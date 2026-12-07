# Moving Forward Solutions Co. — Website

React front end + Node.js (Express) back end. There is no database: all lead capture, bookings and
payments go through GoHighLevel forms embedded on the site.

```
MFSC-app/
├── client/    React (Vite) front end   → open this folder for UI work
└── backend/   Node.js + Express API    → open this folder for server work
```

## Run it locally

Two terminals:

```bash
# 1. API (http://localhost:5000)
cd backend
cp .env.example .env
npm install
npm run dev

# 2. Website (http://localhost:5173)
cd client
npm install
npm run dev
```

Vite proxies `/api` to the backend, so no client config is needed in development. If port 5000 or
5173 is taken, start the backend with `PORT=5055` and the client with
`API_PROXY_TARGET=http://localhost:5055 npx vite --port 5273`.

## What the backend does

The assessment's questions and scoring live on the server (`backend/src/data` and
`backend/src/services`), so the logic is in one place and not exposed in the browser bundle.

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/assessment/questions` | The assessment questions |
| POST | `/api/assessment/score` | Takes `{ answers }`, returns the diagnosis, the recommended solution and the GoHighLevel results-form URL (with scores as query parameters) |

## Deploying

- **Client:** deploy `client/` (build `npm run build`, output `dist`). `client/vercel.json` rewrites all
  routes to `index.html` for client-side routing. Set `VITE_API_URL` to the deployed backend URL.
- **Backend:** deploy `backend/` to any Node 20.6+ host (Render, Railway, Fly, a VPS). Set `CLIENT_ORIGIN`
  to the website's URL(s) (CORS) and optionally `GHL_GATE_FORM_URL`.

## GoHighLevel forms

Form IDs are in `client/src/config/site.js` (newsletter) and the page files (contact form on About).
The assessment results form URL is set by `GHL_GATE_FORM_URL` in `backend/.env`.
