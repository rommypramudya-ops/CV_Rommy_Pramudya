# CV Rommy Pramudya

Public professional profile built with static HTML/CSS/JavaScript and structured JSON data.

## Current status
- Public CV page with responsive layout.
- CV content is stored in `data/cv.json`.
- Browser print-to-PDF layout is available through the **Download PDF** button.
- Authenticated visual editor and direct save are planned but are not enabled yet.
- The final seven-page PDF with appendices still needs to be added as a downloadable asset.

## Deploy to GitHub Pages
1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. The included workflow deploys the site after each push to `main`.

## Edit content
Until the authenticated editor backend is configured, update `data/cv.json` while signed in to GitHub as the repository owner. Public visitors have no repository write permission.

## Security
This repository is public and should contain public CV information only. Never commit OAuth client secrets, GitHub tokens, personal identity documents, or private source files.