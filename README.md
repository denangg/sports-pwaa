# Sports PWA — Full-stack Example (React + Express + MongoDB)

This repository is a minimal, ready-to-run **Progressive Web App** (PWA) with:
- Local username/password authentication (JWT + bcrypt)
- Google Sign-In (OAuth 2.0 via passport-google-oauth20)
- CRUD tasks API (create / edit / delete tasks)
- Frontend React SPA (Vite)
- Service Worker + manifest (offline caching & installability)
- MongoDB for persistent storage

## What's included
- `backend/` — Express API server
- `frontend/` — Vite + React app (PWA assets & service worker)
- `.env.example` files with environment variables placeholders

## Quick start (local)
1. Install MongoDB locally or use a cloud MongoDB and set `MONGO_URI` in `backend/.env`.
2. Copy `.env.example` to `backend/.env` and fill values (especially `JWT_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and `FRONTEND_URL`).
3. From `backend/` install dependencies and run server:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
4. From `frontend/` install and run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
5. Open `http://localhost:5173`.
6. To enable Google Sign-In: create OAuth 2.0 credentials in Google Cloud Console and set redirect URI to `http://localhost:4000/api/auth/google/callback` (or your deployed backend URL).

## Notes
- This is a starter template focused on requirements requested. For production please:
  - Use HTTPS, secure cookies, stronger CSRF protections.
  - Validate/sanitize all inputs and add rate limiting.
  - Use environment secrets (not checked into VCS).
  - Provide proper icons for the PWA in `frontend/public/icons` and update `manifest.json`.
  - Consider using refresh tokens, rotating secrets, and secure session handling for OAuth flows.

Enjoy! 🎯
