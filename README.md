# Brahmansh Rathore — Developer Portfolio

A Next.js App Router portfolio with dark/light themes, project case studies, GitHub API integration and Resend contact delivery.

## Stack

- Next.js and TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React
- React Hook Form and Zod
- Resend
- next-themes

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Configuration

Centralize personal information in `src/config/portfolio.ts`.

Before publishing, replace remaining placeholder values including:

- `public/resume.pdf`
- Project repositories and live demo URLs
- Production domain in `src/app/sitemap.ts` and `src/app/robots.ts`

## Contact email

Copy `.env.example` to `.env.local`:

```env
RESEND_API_KEY=re_your_api_key
CONTACT_TO_EMAIL=brahmanshthakur@gmail.com
CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
```

The form reports an unavailable state rather than simulating delivery when credentials are missing.

## Validation

```bash
npm run lint
npm run build
```

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import it in Vercel.
3. Add the contact environment variables.
4. Add the production domain and update sitemap/robots domains.
