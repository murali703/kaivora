# KAIVORA Deployment Guide

## 1. Web App (`apps/web`) on Vercel
1. Import `https://github.com/murali703/kaivora` into Vercel.
2. Set **Root Directory** to `apps/web` (so Vercel detects `next` in `apps/web/package.json`, while `apps/web/vercel.json` installs and builds from the monorepo root).
3. Set `NEXT_PUBLIC_API_URL` to your deployed backend API URL (e.g., `https://kaivora-api.onrender.com/api/v1`).

## 2. Backend (`backend/`) on Render / Railway / VPS
1. Use `infrastructure/render.yaml` (Render Blueprint) or `infrastructure/backend.Dockerfile`.
2. Provision PostgreSQL (with `CREATE EXTENSION IF NOT EXISTS postgis;`) and Redis.
3. Set environment variables from `.env.example`:
   - `ENVIRONMENT=production`
   - `ENABLE_DEMO_SEED=false`
   - `SECRET_KEY` (32+ random bytes)
   - `CORS_ORIGINS=https://your-vercel-domain.vercel.app`
   - External provider keys (`GOOGLE_MAPS_API_KEY`, `RAZORPAY_*`, `FCM_SERVER_KEY`, `OTP_PROVIDER_API_KEY`).

## 3. Full Stack with Docker Compose
```bash
cd infrastructure
docker compose up --build -d
```
- Web: `http://localhost:3000`
- Backend API: `http://localhost:8000`
- Swagger Docs: `http://localhost:8000/docs`

## 4. Mobile Apps (`apps/customer-mobile`, `apps/worker-mobile`)
Configure `EXPO_PUBLIC_API_URL=https://kaivora-api.onrender.com/api/v1` and build with Expo EAS (`eas build --platform android`).
