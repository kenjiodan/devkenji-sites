# Deploy — Cloudflare

Repository: `devkenji-sites`

## Setup (once)

1. Cloudflare → **Workers & Pages → Create application → Connect to Git**
2. Connect GitHub and select the `devkenji-sites` repository
3. Production branch: `main`
4. Framework preset: **None**
5. Build command: *(empty)*
6. Build output directory: `/` (root — `index.html` is the target)
7. **Save and Deploy**

## Updates

Every commit to `main` triggers a new deployment automatically.
There is no build step: root files and `assets/` are served as-is.
