# Lienmark web app

Next.js app for the Lienmark asset lien registry. This is the design-stage UI. It uses testnet data only.

## Setup

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server. |
| `pnpm build` | Make a production build. |
| `pnpm start` | Serve the production build. |
| `pnpm typecheck` | Run TypeScript with no output files. |

## Layout

- `app/layout.tsx` sets the page metadata and fonts.
- `app/page.tsx` renders the dashboard.
- `components/lienmark-dashboard.tsx` holds the main screens and mock data.
- `components/ui/` has the shared UI primitives.
- `lib/utils.ts` has the `cn` class helper.

The app is in design stage. Buttons show notices instead of calling contracts or a wallet.
