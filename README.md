# DevLearn Platform — Epic 1 App Shell

Core bootstrap for Next.js 15 + Tailwind v4 + Prisma 6 + Supabase connection scaffolding.

## Prerequisites

- Node.js 20+
- npm 10+
- Supabase project (for real DB migration)

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create local environment file from template:

```bash
cp .env.local.example .env.local
```

3. Fill real values in `.env.local`:

- `DATABASE_URL` (pooled, port 6543, `?pgbouncer=true`)
- `DIRECT_URL` (direct, port 5432)
- `GEMINI_API_KEY`

4. Validate Prisma schema:

```bash
npx prisma validate
```

5. Run initial migration (requires real Supabase credentials):

```bash
npx prisma migrate dev --name init
```

6. Generate Prisma client:

```bash
npx prisma generate
```

7. Start development server:

```bash
npm run dev
```

Open: http://localhost:3000

## Routes available in Epic-1

- `/` — home + app shell + sidebar
- `/lessons/html-basics/first-heading` — dynamic lesson placeholder

## Tailwind v4 note (important)

This project uses **Tailwind CSS v4 CSS-only setup**:

- Global file: `app/globals.css`
- Directive: `@import "tailwindcss";`
- No `tailwind.config.js` / `tailwind.config.ts` required for this epic

Reference: https://tailwindcss.com/docs/installation/framework-guides/nextjs

## Environment & secrets

- `.env.local` is ignored by git
- `.env.local.example` is committed
- Never commit real credentials

## Troubleshooting

### Prisma migrate fails with P1013 (invalid database URL)

Cause: placeholder values still in `.env.local`.

Fix:
- Replace placeholders with real Supabase credentials
- Ensure URL format is valid and password is URL-encoded when needed

### Prisma migrate fails with connectivity/auth errors

Fix:
- Verify project reference and password
- Confirm `DIRECT_URL` uses port `5432`
- Confirm `DATABASE_URL` uses port `6543` with `?pgbouncer=true`

### Sidebar not visible on mobile

Use the `Open menu` button in the top-left corner.

### Styles not applying

Confirm `app/layout.tsx` imports `./globals.css` and `globals.css` contains `@import "tailwindcss";`
