# KSquared Portfolio

The KSquared portfolio and content dashboard, built with Next.js, React, TypeScript, Tailwind CSS, Supabase, and Framer Motion. Vercel is the production host; public Supabase Storage and Unsplash images use Next.js image optimization.

## Local development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and set your Supabase project URL and anon key.
3. Start Next.js:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000.
4. Validate and build:
   ```bash
   npm run typecheck
   npm run build
   ```

## Vercel deployment

Import the repository into Vercel with the **Next.js** framework preset. Add these environment variables to the Vercel project for every deployed environment:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SUPABASE_STORAGE_BUCKET` (optional; defaults to `portfolio-images`)

After deployment, add the production and preview URLs to the Supabase Auth redirect allow list. Ensure the Supabase Auth callback URL is authorized in your Google OAuth client. Next.js Image Optimization is enabled for Supabase Storage and Unsplash images.

## Routes

- `/`, `/about`, `/services`, `/work`, `/work/[id]`
- `/case-study/[id]`
- `/admin/login`, `/admin/dashboard` and its content sections
