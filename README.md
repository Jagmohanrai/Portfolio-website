# Modernmonk portfolio

## Run locally

```bash
npm install
npm run dev
```

## Deploy on GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and publishes the static Next.js export when changes are pushed to `main` or `master`.

1. Create a GitHub repository and push this project to it.
2. In the repository, open **Settings → Pages** and set the publishing source to **GitHub Actions**.
3. Push to `main` or `master`, or run the workflow from the **Actions** tab.

The workflow reads the base path from the repository's Pages settings: none for a custom domain, and the repository path for a `github.io` project site. Keep `deploy.yml` as the only workflow that publishes to Pages.

## Update profile stats

Edit the `socialStats` values near the top of `app/page.tsx`.
