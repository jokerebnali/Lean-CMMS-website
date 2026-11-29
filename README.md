# Lean CMMS website

Static marketing website for Lean CMMS, in Arabic and English, with an interactive in-browser demo.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Language chooser. The choice is remembered in the browser. |
| `ar/index.html`, `en/index.html` | Marketing pages. |
| `ar/demo.html`, `en/demo.html` | Interactive demo with sample data. Nothing is sent to a server. |
| `assets/` | Shared styles, scripts and logo. `demo.js` holds the sample data and demo logic. |
| `_headers`, `404.html` | Cloudflare Pages settings and the not-found page. |

There is no build step. Any static host can serve the folder as it is.

## Deploying on Cloudflare Pages

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
2. Select this repository and the `main` branch.
3. Framework preset: None. Build command: leave empty. Build output directory: `/`.
4. Save and deploy. Every push to `main` publishes the site again.

## Previewing locally

Open `index.html` in a browser, or run `python -m http.server` in this folder and open http://localhost:8000.
