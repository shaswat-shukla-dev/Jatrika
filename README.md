# 🏛️ Jatrika — AI-Powered Bengal Heritage Travel Guide

> **Tradition Hacks 2026** · React + Vite + Tailwind · Powered by **Groq LLaMA-3.3-70B**

Jatrika (যাত্রিক — Bengali for *traveller*) is an AI-powered Kolkata heritage itinerary planner. Answer a short quiz about your travel style and instantly receive a personalized multi-day itinerary, cultural deep-dives, live Kolkata weather, and gamified place badges — all celebrating the richness of Bengal's history and traditions.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🤖 AI Itinerary | Personalized day-by-day Kolkata heritage plan via Groq LLaMA-3.3-70B |
| 🏛️ Cultural Insights | Rich historical & cultural stories for each heritage site |
| 🌤️ Live Weather | Real-time Kolkata weather via Open-Meteo (no key needed) |
| 🗺️ Interactive Map | Free OpenStreetMap embeds — no Google Maps key required |
| 🏅 Badge System | Gamified visit tracking with unlockable achievement badges |
| 📤 Share Itinerary | Copy-to-clipboard & native share sheet support |
| 🔒 Secure API | Groq API key is **server-side only** — never exposed to the browser |

---

## 🏗️ Architecture — API Key Security

```
Browser (React SPA)
       │
       │  POST /.netlify/functions/groq
       │  { messages: [...] }
       ▼
Netlify Serverless Function  ◄── GROQ_API_KEY (env var, server-side only)
       │
       │  POST https://api.groq.com/openai/v1/chat/completions
       │  Authorization: Bearer <key>
       ▼
  Groq API (LLaMA-3.3-70B)
```

The Groq API key **never** appears in:
- The browser JavaScript bundle
- `vite.config.js` or any `VITE_*` variable
- GitHub Actions build environment
- Any committed file

---

## 🚀 Quick Start (Local)

### Prerequisites
- Node.js 20+
- A free [Groq API key](https://console.groq.com/keys)
- Netlify CLI: `npm install -g netlify-cli`

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/your-username/jatrika.git
cd jatrika

# 2. Install dependencies
npm install

# 3. Set your Groq key (never commit this file)
cp .env.example .env
# Edit .env → set GROQ_API_KEY=gsk_...

# 4. Run with Netlify Dev (serves both Vite + Functions)
netlify dev
# App opens at http://localhost:8888
```

> ⚠️ Use `netlify dev`, NOT `npm run dev` — plain Vite cannot run serverless functions.

---

## 📁 Project Structure

```
jatrika/
├── netlify/
│   └── functions/
│       └── groq.js          ← 🔒 Secure Groq API proxy (server-side only)
├── src/
│   ├── components/          ← All React UI components
│   ├── hooks/
│   │   └── useItinerary.js  ← App state + AI call orchestration
│   ├── utils/
│   │   ├── api.js           ← Calls proxy — zero API keys here
│   │   ├── helpers.js
│   │   └── miroUtils.js
│   ├── data/
│   │   └── places.js        ← Kolkata heritage places database
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── .env.example             ← Template — copy to .env, never commit .env
├── netlify.toml             ← Netlify build + headers + functions config
├── vite.config.js
└── package.json
```

---

## 🌐 Deployment (Netlify)

Full step-by-step instructions are in **DEPLOYMENT.md**.

Quick summary:
1. Push to GitHub
2. Connect repo on [app.netlify.com](https://app.netlify.com)
3. Add `GROQ_API_KEY` in **Netlify dashboard → Environment variables**
4. Deploy ✅

---

## 🤖 AI Model

| Property | Value |
|---|---|
| Provider | [Groq](https://groq.com) |
| Model | `llama-3.3-70b-versatile` |
| Speed | ~500 tokens/sec on GroqCloud |
| Free tier | 14,400 requests/day |
| Context window | 131,072 tokens |
| Fallback | Static itinerary served if API is unavailable |

---

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite 5, Tailwind CSS 3
- **AI:** Groq API (LLaMA-3.3-70B) via Netlify serverless proxy
- **Maps:** OpenStreetMap (free, no key)
- **Weather:** Open-Meteo (free, no key)
- **Hosting:** Netlify (CDN + Functions)
- **CI/CD:** GitHub Actions

---

## 🔐 Security Notes

- `GROQ_API_KEY` is a **server-side** environment variable — set it only in the Netlify dashboard
- The browser bundle contains **zero** AI API keys
- Content-Security-Policy in `netlify.toml` does not allowlist `api.groq.com` (browser never calls it)
- The proxy validates input and enforces CORS to your domain only

---

## 📄 License

MIT — see [LICENSE](LICENSE)

---

*Built with ❤️ for Tradition Hacks 2026 — celebrating the living heritage of Bengal*
