# 🚀 Jatrika — Extensive Deployment Guide

This guide covers every deployment path: local development, Netlify (recommended), Vercel, and self-hosted Docker. It also explains exactly why and how the Groq API key is kept secret.

---

## Table of Contents

1. [How API Key Security Works](#1-how-api-key-security-works)
2. [Prerequisites](#2-prerequisites)
3. [Local Development](#3-local-development)
4. [Netlify Deployment (Recommended)](#4-netlify-deployment-recommended)
   - 4a. Via Netlify UI
   - 4b. Via Netlify CLI
   - 4c. Via GitHub Actions (CI/CD)
5. [Vercel Deployment (Alternative)](#5-vercel-deployment-alternative)
6. [Self-Hosted / Docker](#6-self-hosted--docker)
7. [Environment Variables Reference](#7-environment-variables-reference)
8. [Troubleshooting](#8-troubleshooting)
9. [Security Checklist](#9-security-checklist)

---

## 1. How API Key Security Works

### The Problem with the Old Approach

The original project called `https://api.anthropic.com/v1/messages` directly from `src/utils/api.js`, which runs **in the browser**. Any API key passed in the `Authorization` header or stored as a `VITE_` environment variable is **fully visible** to anyone who:
- Opens DevTools → Network tab
- Runs `strings` on the JS bundle in `dist/`
- Views the page source

### The Solution: Server-Side Proxy

```
┌─────────────────────────────────────────────────┐
│  Browser (public, untrusted)                    │
│                                                 │
│  fetch('/.netlify/functions/groq', {            │
│    method: 'POST',                              │
│    body: JSON.stringify({ messages: [...] })    │  ← No key here
│  })                                             │
└───────────────────┬─────────────────────────────┘
                    │ HTTPS
┌───────────────────▼─────────────────────────────┐
│  Netlify Function  (server-side, trusted)       │
│                                                 │
│  const apiKey = process.env.GROQ_API_KEY  ◄─── │── set in Netlify dashboard only
│                                                 │
│  fetch('https://api.groq.com/openai/v1/...', { │
│    headers: { Authorization: `Bearer ${apiKey}` │
│  })                                             │
└─────────────────────────────────────────────────┘
```

**Key guarantees:**
- `GROQ_API_KEY` is **not** prefixed with `VITE_`, so Vite never inlines it into the browser bundle
- It is only accessible inside `netlify/functions/groq.js` at runtime on Netlify's servers
- The browser bundle can be fully inspected by attackers with zero risk of key exposure
- Content-Security-Policy blocks the browser from ever calling `api.groq.com` directly

---

## 2. Prerequisites

| Tool | Version | Install |
|---|---|---|
| Node.js | 20+ | [nodejs.org](https://nodejs.org) |
| npm | 10+ | bundled with Node |
| Git | any | [git-scm.com](https://git-scm.com) |
| Netlify CLI | latest | `npm i -g netlify-cli` |
| Groq account | free | [console.groq.com](https://console.groq.com) |

---

## 3. Local Development

### 3.1 Clone & install

```bash
git clone https://github.com/your-username/jatrika.git
cd jatrika
npm install
```

### 3.2 Create your local `.env`

```bash
cp .env.example .env
```

Open `.env` and fill in:

```env
# Required for AI features
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Optional
VITE_GOOGLE_MAPS_API_KEY=AIza...
VITE_MIRO_CLIENT_ID=3458...
```

> `.env` is in `.gitignore` — it will never be committed.

### 3.3 Start the dev server

```bash
netlify dev
```

This command:
1. Starts Vite (React app) on an internal port
2. Starts the Netlify Functions emulator
3. Proxies everything through `http://localhost:8888`

The Groq function is available at `http://localhost:8888/.netlify/functions/groq`.

> ⚠️ **Do not** use `npm run dev`. Plain Vite cannot run serverless functions, so all AI calls will 404.

### 3.4 Test the function directly

```bash
curl -X POST http://localhost:8888/.netlify/functions/groq \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Say hello in Bengali JSON: {\"greeting\":\"...\"}"}]}'
```

Expected response: `{"text":"{\"greeting\":\"Nomoshkar!\"}"}` (or similar)

---

## 4. Netlify Deployment (Recommended)

### 4a. Via Netlify UI

1. **Push your code to GitHub** (make sure `.env` is NOT committed — check `.gitignore`)

2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import an existing project** → **Deploy with GitHub**

3. Authorize Netlify to access your repo, then select it

4. Build settings are auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`
   
   Click **Deploy site**

5. The first deploy will likely succeed but AI features will return fallback data (no key yet). Now add the key:

6. **Site settings → Environment variables → Add a variable**:
   ```
   Key:   GROQ_API_KEY
   Value: gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
   Scope: **All scopes** (or at minimum: Functions)

7. **Deploys → Trigger deploy → Deploy site** (redeploy to pick up the new env var)

8. Visit your Netlify URL — the AI features should now work ✅

### 4b. Via Netlify CLI

```bash
# Login (opens browser)
netlify login

# Link to existing site or create new
netlify init

# Set the secret key on Netlify's servers
netlify env:set GROQ_API_KEY gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Optional keys
netlify env:set VITE_GOOGLE_MAPS_API_KEY AIza...
netlify env:set VITE_MIRO_CLIENT_ID 3458...

# Build and deploy to production
netlify deploy --build --prod
```

### 4c. Via GitHub Actions (CI/CD)

The repo includes `.github/workflows/deploy.yml` which automatically deploys on every push to `main`.

**Setup steps:**

1. Go to your GitHub repo → **Settings → Secrets and variables → Actions**

2. Add these repository secrets:

   | Secret | Value | Notes |
   |---|---|---|
   | `NETLIFY_AUTH_TOKEN` | Your Netlify personal access token | Netlify → User settings → Applications → New access token |
   | `NETLIFY_SITE_ID` | Your Netlify site ID | Netlify → Site settings → General → Site ID |
   | `VITE_GOOGLE_MAPS_API_KEY` | Your Google Maps key | Optional |
   | `VITE_MIRO_CLIENT_ID` | Your Miro client ID | Optional |

   > ⚠️ `GROQ_API_KEY` is **intentionally NOT** a GitHub secret — it is set in the Netlify dashboard and injected at function runtime, never at build time.

3. Push to `main` → GitHub Actions builds, deploys, and runs Lighthouse automatically

---

## 5. Vercel Deployment (Alternative)

Vercel supports serverless functions natively. Follow these steps to adapt the project:

### 5.1 Create `api/groq.js`

```bash
mkdir -p api
cp netlify/functions/groq.js api/groq.js
```

Edit `api/groq.js` — replace the Netlify handler export with a Vercel one:

```js
// Replace the entire export at the bottom of the file with:
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }
  // ... rest of the logic, replace `return { statusCode, body }` with
  //     `res.status(statusCode).json(JSON.parse(body))`
}
```

### 5.2 Update `vite.config.js` for Vercel rewrites

```js
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000', // Vercel dev server
    },
  },
});
```

### 5.3 Update the fetch URL in `src/utils/api.js`

Change `/.netlify/functions/groq` to `/api/groq`.

### 5.4 Deploy

```bash
npm i -g vercel
vercel login
vercel env add GROQ_API_KEY   # paste your key, set to Production+Preview+Development
vercel --prod
```

---

## 6. Self-Hosted / Docker

For teams who want full control, here is a minimal Docker setup.

### 6.1 `Dockerfile`

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
RUN npm install -g netlify-cli
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/netlify ./netlify
COPY netlify.toml .
EXPOSE 8888
CMD ["netlify", "dev", "--port", "8888", "--no-open"]
```

### 6.2 Build & run

```bash
docker build -t jatrika .
docker run -p 8888:8888 -e GROQ_API_KEY=gsk_... jatrika
```

App available at `http://localhost:8888`.

### 6.3 With docker-compose

```yaml
version: '3.9'
services:
  jatrika:
    build: .
    ports:
      - "8888:8888"
    environment:
      - GROQ_API_KEY=${GROQ_API_KEY}        # from host environment or .env
    restart: unless-stopped
```

```bash
GROQ_API_KEY=gsk_... docker-compose up -d
```

---

## 7. Environment Variables Reference

| Variable | Side | Required | Description |
|---|---|---|---|
| `GROQ_API_KEY` | Server only | ✅ Yes | Groq API key — set in Netlify dashboard, never in code or `VITE_*` |
| `VITE_GOOGLE_MAPS_API_KEY` | Browser | ❌ Optional | Google Maps embed. App falls back to OSM if absent. Restrict to your domain in Google Console |
| `VITE_MIRO_CLIENT_ID` | Browser | ❌ Optional | Miro OAuth client ID for board export feature |
| `VITE_MIRO_REDIRECT_URI` | Browser | ❌ Optional | OAuth redirect URI (must match Miro app settings) |
| `VITE_APP_NAME` | Browser | ❌ Optional | Displayed app name (default: Jatrika) |
| `VITE_APP_URL` | Browser | ❌ Optional | Canonical URL (default: https://jatrika.netlify.app) |

### How Vite handles env vars

Vite **inlines** all `VITE_*` variables into the browser JS bundle at build time. This is intentional for public config values like Google Maps keys (which are restricted by HTTP referrer in Google Console anyway).

`GROQ_API_KEY` has no `VITE_` prefix — Vite ignores it entirely during the build. It only exists on the Netlify server, readable as `process.env.GROQ_API_KEY` inside serverless functions at request time.

---

## 8. Troubleshooting

### AI returns fallback data (no error in console)

- The Groq proxy returned an error that was silently caught
- Check: **Netlify → Functions → groq → Logs**
- Most common cause: `GROQ_API_KEY` not set or typo in the key name
- Fix: Netlify dashboard → Environment variables → verify key name is exactly `GROQ_API_KEY`

### `/.netlify/functions/groq` returns 404 locally

- You ran `npm run dev` instead of `netlify dev`
- Fix: `netlify dev` (requires `npm i -g netlify-cli`)

### CORS error in browser console

- The function's `allowedOrigins` array doesn't include your URL
- Fix: edit `netlify/functions/groq.js` → add your preview URL to `allowedOrigins`

### `GROQ_API_KEY is not set` in function logs

- The env var exists in `.env` but wasn't set in the Netlify dashboard
- Fix: Netlify dashboard → Site settings → Environment variables → Add `GROQ_API_KEY`
- Then redeploy (env vars require a new deploy to take effect)

### Groq returns 429 (rate limit)

- Free tier: 14,400 req/day, 30 req/minute
- The app has a built-in static fallback — users still get an itinerary
- Consider [Groq paid plans](https://console.groq.com/settings/billing) for production traffic

### Build fails on GitHub Actions

- Check that `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` secrets are set in GitHub
- `GROQ_API_KEY` should NOT be a GitHub secret — it belongs only on Netlify
- Run `netlify status` locally to verify CLI auth

---

## 9. Security Checklist

Before going to production, verify each of these:

- [ ] `GROQ_API_KEY` is set in **Netlify dashboard** (not GitHub secrets, not `.env` in repo)
- [ ] `.env` is listed in `.gitignore` (it is by default)
- [ ] No `VITE_GROQ_API_KEY` variable exists anywhere
- [ ] `git log --all -- .env` shows no accidental commits
- [ ] The browser Network tab shows calls to `/.netlify/functions/groq`, not `api.groq.com`
- [ ] DevTools → Sources → search the bundle for your key prefix `gsk_` → returns nothing
- [ ] `Content-Security-Policy` header in `netlify.toml` does NOT include `api.groq.com` in `connect-src`
- [ ] If using Google Maps, the key is restricted to your domain in [Google Cloud Console](https://console.cloud.google.com)
- [ ] Netlify function logs show `[groq proxy]` entries with no key material

---

*Jatrika — Tradition Hacks 2026 · Secure by design*
