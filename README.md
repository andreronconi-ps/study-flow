# Study Flow

Study Flow is a TanStack Start app with Supabase integration.

## Local development

```bash
pnpm install
pnpm run dev
```

Copy `.env.example` to `.env` and fill in the Supabase values before running locally.

## Deployment

This project builds to a Cloudflare Worker through Nitro. The included GitHub Actions workflow deploys on every push to `main`.

Add these repository secrets in GitHub before the first deploy:

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`
- `SUPABASE_PROJECT_ID`
- `SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_URL`
- `VITE_SUPABASE_PROJECT_ID`
- `VITE_SUPABASE_PUBLISHABLE_KEY`
- `VITE_SUPABASE_URL`
