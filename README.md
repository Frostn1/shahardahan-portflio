This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deployment

Deploys run automatically on push via [GitHub Actions](.github/workflows/deploy.yml):

| Branch | Worker | URL |
| --- | --- | --- |
| `main` | `shahardahan-portflio-workers` | https://shahardahan.com |
| `dev`  | `shahardahan-portflio-staging` | https://shahardahan-portflio-staging.aui-svi.workers.dev |

You can also trigger either deploy manually from the Actions tab → **Deploy** → **Run workflow**.

### One-time setup

Add the following repository secrets in **Settings → Secrets and variables → Actions**:

- `CLOUDFLARE_API_TOKEN` — create at <https://dash.cloudflare.com/profile/api-tokens> using the **Edit Cloudflare Workers** template
- `CLOUDFLARE_ACCOUNT_ID` — shown on any zone overview, or via `npx wrangler whoami`

### Local deploys

```bash
bun run deploy                # production
npx wrangler deploy --env staging   # staging
```
