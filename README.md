# NVIDIA GLM Chat

Production-ready AI chat interface powered by NVIDIA GLM models. Brutalist design, persistent sessions, streaming responses.

## Features

- **Persistent Chat Sessions** — Multiple conversations saved in localStorage, survive refresh
- **Streaming Responses** — Real-time token streaming from NVIDIA API
- **Brutalist UI** — Pure white background, bold black borders, yellow accents, monospace typography
- **Responsive** — Works on desktop, tablet, and mobile
- **Rate Limiting** — 10 requests/minute per IP on the API
- **Input Validation** — Server-side sanitization prevents abuse
- **Error Boundaries** — Graceful crash recovery
- **Security Headers** — X-Frame-Options, CSP, nosniff, referrer-policy

## Tech Stack

- Next.js 14 (App Router)
- React 18
- OpenAI SDK (NVIDIA compatible)
- Lenis (smooth scrolling)

## Quick Start

```bash
# 1. Clone
# 2. Install dependencies
npm install

# 3. Add your NVIDIA API key
cp .env.example .env.local
# Edit .env.local and set NVIDIA_API_KEY=nvapi-...

# 4. Run dev server
npm run dev

# 5. Build for production
npm run build
npm start
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NVIDIA_API_KEY` | Yes | From [build.nvidia.com](https://build.nvidia.com) |

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel --prod
```

Set `NVIDIA_API_KEY` in Vercel Dashboard > Project Settings > Environment Variables.

### Docker

```bash
docker build -t nvidia-chat .
docker run -p 3000:3000 -e NVIDIA_API_KEY=your-key nvidia-chat
```

## License

MIT
