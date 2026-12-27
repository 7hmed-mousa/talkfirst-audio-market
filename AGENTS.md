<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- One route (`src/routes/index.tsx`) serves both views: `?t=<track id>` renders the audio player, otherwise the storefront. Why: printed QR codes point at the site root with only a query parameter.
- The site must also run as plain static files: `bun run build:static` writes them to `dist/client` (build output directory for Cloudflare Pages). Keep everything client-renderable; no server functions or server routes. Why: the user hosts on Cloudflare Pages.
- Media the pages show lives in `public/` (not CDN asset pointers). Why: `/__l5e/` asset URLs only resolve on Lovable hosting.
- `public/tracks.json` follows `tracks.schema.json` (object keyed by track id); `src/lib/tracks.ts` is the only reader. Never overwrite `public/audio/`, `public/qr_codes/`, `public/tracks.json`, `data/`, `pipeline/` or `schemas/`.
- Brand colors and fonts are tokens in `src/styles.css`; the wordmark and waveforms are drawn in code (`src/components/brand`). Book covers are the user's own artwork in `public/images/covers/<level>.webp`, shown only through `BookCover`. Why: the user supplies the cover art.
- Each product has its own page at `/books/<slug>` (`src/routes/books.$slug.tsx`), with all book copy in `src/lib/catalog.ts`; the cart and currency live in `StoreProvider` in the root route so they survive page changes.
