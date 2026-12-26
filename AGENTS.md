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

## Portfolio page styling
- The home page uses plain class names styled in `src/portfolio.css`, all nested under `.pf`, instead of Tailwind utilities. Why: the page is a faithful port of a reference site's stylesheet; keep changes to its look in that file.

## GitHub Pages deployment
- `bun run build:pages` (GITHUB_PAGES=true) prerenders `/` to static HTML in `dist/client` under the `BASE_PATH` sub-path; `.github/workflows/deploy.yml` publishes it on push to `main`. Why: the site must run on GitHub Pages with no server.
- Keep the page free of server functions and server routes, and import images as bundled files from `src/assets` (not `.asset.json` pointers or absolute `/` paths). Why: those only work on Lovable hosting and break under the sub-path.
