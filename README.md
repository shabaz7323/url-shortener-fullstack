# URL Shortener (Node.js + MongoDB)

Quickstart:

1. Copy `.env.example` to `.env` and edit if needed.
2. Run locally:
   - `npm install`
   - `npm run dev`
3. Or with Docker:
   - `docker compose up --build`

API endpoints:
- `POST /api/shorten` { originalUrl }
- `GET /:shortId` -> redirect
- `GET /api/stats/:shortId` -> stats



Fullstack setup included: server + client (React + Vite). See /client for frontend.
