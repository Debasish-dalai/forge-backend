# Forge Backend

Express + TypeScript. Runs as a normal Node server locally, and as a Vercel Serverless Function in production.

## Endpoints
- `GET  /api/health` — health check
- `POST /api/parse` — multipart upload (`file`), returns parsed summary (stub)
- `POST /api/ask` — JSON `{ question }`, returns AI answer (stub)

## Run locally
```bash
npm install
npm run dev   # http://localhost:4000
```

Test locally:
```bash
curl http://localhost:4000/api/health
```

## Deploy to Vercel
1. Push this folder to its own GitHub repo.
2. Vercel → New Project → import repo.
3. Framework preset: Other.
4. Deploy. Your backend URL becomes `https://your-backend.vercel.app`.
5. Open `https://your-backend.vercel.app/api/health`; it should return `{ "ok": true, ... }`.

## Environment variables on Vercel
Set these in the backend Vercel project:

```bash
FRONTEND_URL=https://your-frontend.vercel.app
CORS_ORIGIN=https://your-frontend.vercel.app
```

Then redeploy the backend.

## Next steps
- Replace the stub in `src/app.ts` `/api/parse` with real PDF/CSV parsing (`pdf-parse`, `papaparse`, `xlsx`) and an LLM extraction call.
- Add auth.
- Persist parsed transactions to a database.
