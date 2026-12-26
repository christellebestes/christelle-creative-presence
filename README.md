# Christelle Bestes · Portfolio

Portfolio site of Christelle Bestes, full cycle bookkeeper.

Live at https://christellebestes.github.io/christellebestes-portfolio/

## Development

```sh
bun install
bun run dev
```

## Deployment (GitHub Pages)

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site to
static HTML and publishes it to GitHub Pages.

One-time setup in the GitHub repository: **Settings → Pages → Source → GitHub Actions**.

To build the static site locally:

```sh
bun run build:pages   # output in dist/client (index.html + assets)
```

The site is served from `/<repository-name>/`. Override with `BASE_PATH=/other-path/`.
