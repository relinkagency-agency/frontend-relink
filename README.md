# Relink Agency

Next.js 16 (App Router) · Tailwind v4 · Drizzle + Neon Postgres · better-auth · Cloudinary · Resend.

## Scripts

```bash
pnpm dev            # local dev
pnpm build && pnpm start
pnpm lint           # biome check
pnpm db:push        # push schema to the database
pnpm db:studio
```

Create the first admin user:

```bash
npx tsx scripts/create-user.ts <email> <password> [name]
```

## Environment variables

Set these locally in `.env.local` and in the host's dashboard.

| Variable | Used for |
|---|---|
| `DATABASE_URL` | Neon Postgres connection string |
| `BETTER_AUTH_URL` | Public site URL, e.g. `https://relinkagency.com` |
| `BETTER_AUTH_SECRET` | better-auth signing secret |
| `NEXT_PUBLIC_APP_URL` | Same public URL, used by the browser auth client |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Cloudinary uploads (server only) |
| `RESEND_API_KEY` | Contact and feedback emails |
| `CONTACT_EMAIL` | Where enquiry notifications are sent |
