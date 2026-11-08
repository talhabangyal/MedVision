# Full-Stack Next.js (React) + Python (FastAPI) on Vercel

A full-stack web application with a **React 19 / Next.js (App Router)** frontend and a **Python (FastAPI)** serverless backend, configured and deployment-ready for **Vercel**.

## 🚀 Architecture Overview

- **Frontend:** Next.js (React 19), App Router, TypeScript, and Tailwind CSS bootstrapped with `npx create-next-app@latest`.
- **Backend:** Python FastAPI (`api/index.py`), Pydantic models, and CORS support.
- **Routing:**
  - In development (`npm run dev`), requests to `/api/py/:path*` are rewritten to local FastAPI (`http://127.0.0.1:8000/api/py/:path*`).
  - In production on Vercel, requests to `/api/py/:path*` are routed directly to the Python Serverless Function (`api/index.py`).
- **Interactive Documentation:** Automatic OpenAPI / Swagger UI served at `/api/py/docs`.

---

## 📁 Project Structure

```text
├── api/
│   └── index.py            # Python FastAPI backend entrypoint (Serverless Function)
├── src/
│   └── app/
│       ├── layout.tsx      # Root Next.js layout
│       ├── page.tsx        # React frontend with live API integration
│       └── globals.css     # Global styles with Tailwind CSS
├── public/                 # Static assets
├── next.config.ts          # Next.js config with development and production API rewrites
├── package.json            # Node.js dependencies and dev scripts
├── requirements.txt        # Python dependencies for Vercel
├── vercel.json             # Vercel deployment and routing rules
└── .vercelignore           # Excludes virtual environments and cache from build bundles
```

---

## 🛠️ Local Development

### 1. Prerequisites

- **Node.js**: v18+ (v20+ recommended)
- **Python**: 3.10+ (installed on PATH)

### 2. Install Python Dependencies

```bash
pip install -r requirements.txt
```

### 3. Install Node.js Dependencies

```bash
npm install
```

### 4. Run Both Frontend and Backend Simultaneously

```bash
npm run dev:all
```

This starts:
- **Next.js Frontend:** [http://localhost:3000](http://localhost:3000)
- **FastAPI Backend:** [http://127.0.0.1:8000](http://127.0.0.1:8000)
- **Interactive Swagger Docs:** [http://localhost:3000/api/py/docs](http://localhost:3000/api/py/docs)

*(You can also run them in separate terminals if preferred using `npm run next-dev` and `npm run fastapi-dev`, or run just Next.js with `npm run dev`)*.

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/py/hello` | Returns greetings and runtime details from Python |
| `GET` | `/api/py/health` | Health check endpoint |
| `POST` | `/api/py/echo` | Accepts JSON `{ "message": string }` and returns transformed response |
| `GET` | `/api/py/docs` | Interactive Swagger API documentation |

---

## ☁️ Deploy to Vercel

This repository is pre-configured and zero-config ready for Vercel:

### Option A: Via GitHub (Recommended)
1. Push this repository to GitHub or GitLab.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects Next.js, sets up the build command (`next build`), and builds the Python serverless function from `api/index.py` using `requirements.txt`.
4. Click **Deploy**.

### Option B: Via Vercel CLI
```bash
npm install -g vercel
vercel
```
