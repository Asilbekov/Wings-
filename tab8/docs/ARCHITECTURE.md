# Architecture Overview

- Next.js 14 App Router (Edge for read, Node for heavy routes)
- Data: Vercel Postgres (Neon), Vercel KV, Vercel Blob
- Auth: NextAuth (Node runtime)
- Rate limiting: Upstash + KV
- Observability: Vercel Analytics + Sentry