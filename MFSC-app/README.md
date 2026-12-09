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

The backend is intentionally small (no database; GoHighLevel handles the data). The assessment runs
entirely in the browser (`client/src/features/assessment`).

| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |

## Deploying

- **Client:** deploy `client/` (build `npm run build`, output `dist`). `client/vercel.json` rewrites all
  routes to `index.html` for client-side routing. Set `VITE_API_URL` to the deployed backend URL.
- **Backend:** deploy `backend/` to any Node 20.6+ host (Render, Railway, Fly, a VPS). Set `CLIENT_ORIGIN`
  to the website's URL(s) (CORS).

## GoHighLevel forms

Form IDs are in `client/src/config/site.js` (newsletter) and the page files (contact form on About).
The assessment results form ID is `assessmentGateFormId` in `client/src/config/site.js`. It receives these
URL params (set matching hidden-field Query Keys in GHL): `recommended_solution`, `priorities`, `answer_1`, `answer_2`, `answer_3`.
