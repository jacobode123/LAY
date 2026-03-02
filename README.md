# Spinah SEO Checker

A comprehensive, free SEO analysis tool built with Next.js. Enter any website URL and get a detailed audit of meta data, page quality, link structure, server configuration, and more.

## Features

- **No Paid API Required** — Uses built-in HTML parsing with Cheerio
- **Email Signup** — Collects user emails via modal with backend storage
- **Comprehensive Checks** — 50+ SEO checks across 5 categories
- **Priority Tasks** — Actionable recommendations sorted by importance
- **Search Engine Preview** — See how your page appears in Google
- **Brand Themed** — Spinah blue (#329ccc) throughout
- **Responsive Design** — Works on desktop, tablet, and mobile
- **One-Click Deploy** — Ready for Vercel

## Getting Started

### Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000

### Deploy to Vercel

1. Push to GitHub
2. Import at vercel.com
3. Click Deploy — no environment variables needed!

## Email Subscribers

**How it works:** When users click "Sign Up Free", a modal appears asking for their email. The email is stored in a JSON file and logged to the server console.

**Viewing subscribers locally:**
```bash
cat data/subscribers.json
```

**Viewing subscribers on Vercel:**
Check your Vercel function logs for `[NEW SIGNUP]` entries, or call the API:
```bash
curl -H "x-admin-key: spinah-admin-2024" https://your-app.vercel.app/api/subscribe
```

**For production:** The JSON file on Vercel resets between deployments. For persistent storage, connect a database (Vercel KV, MongoDB, Supabase, etc.) or forward emails to a service like Mailchimp/ConvertKit via their API.

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze/route.ts     # SEO analysis endpoint
│   │   │   └── subscribe/route.ts   # Email signup endpoint
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx                 # Main UI + signup modal
│   └── lib/
│       └── analyzer.ts              # SEO analysis engine
├── data/
│   └── subscribers.json             # Local email storage
├── tailwind.config.js
├── vercel.json
└── package.json
```

## License

MIT — Built by Spinah
