# Agent Operations

## Cloudflare Pages (`mahdi-elmi`)
- Production site `https://mahdi-elmi.pages.dev` auto-deploys on push to `main` via Cloudflare Pages Git integration (`build_command`: `bun run build`, `destination_dir`: `apps/web/dist`, `root_dir`: `""`).
- Local Cloudflare credentials (`CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` with `Cloudflare Pages: Read + Edit`) live in the gitignored root `.env.local`. Load via `bun --env-file=.env.local ...` (used by `bun run deploy:cf`) or read in memory for Cloudflare API calls; keep `.env.local` untracked and never print the token.
