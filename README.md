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

## ZIRO project status and restart contract

**Audit baseline:** repository tree, README and latest visible commits inspected on 2026-12-24. No Pages deployment or download-notification integration was tested.

### Implemented in repository
- Public static CV site using HTML/CSS/JavaScript and `data/cv.json`.
- Responsive layout and browser print-to-PDF flow.
- GitHub Pages workflow.
- Public phone number masking was committed on 2026-12-12; the phone is no longer a clickable link.
- Supplementary CV sections are available through the details interaction and print layout.

### Not yet completed / not verified
- Authenticated visual editor and direct save are not implemented; `admin/index.html` is present but should not be mistaken for a secured editor.
- Final seven-page PDF with appendices is not present as a downloadable asset.
- Telegram notification on CV download is not implemented/verified.
- Current Pages deployment, mobile browser rendering and print pagination were not tested in this audit.
- No DOB masking task is included in the current project scope; do not add personal fields without a clear requirement.

### Plan
1. Verify the public page and print output on mobile/desktop.
2. Finish and review the final PDF asset, then add it only after content/privacy approval.
3. Decide whether download notifications are still required; if approved, define privacy, bot/chat configuration and abuse controls before implementation.
4. If an editor is required, design real authentication and server-side authorization first; do not expose write credentials in browser JavaScript.
5. Keep public JSON limited to approved professional information.

### Restart from zero — exact order
1. Read this README and inspect `data/cv.json`, `index.html`, `assets/app.js`, CSS and Pages workflow.
2. Establish which information is approved for public display; do not infer missing personal details.
3. Test current layout and print output before changing design.
4. Make content changes in `data/cv.json` and verify the rendered page plus print output.
5. Review privacy/security and inspect the diff before pushing to the public repository.
6. Verify the deployed Pages site after the push.

### Mandatory continuation rules
- Treat this as a public repository: never commit identity documents, private contact details, credentials or private attachments.
- Keep phone masking intact unless explicitly instructed otherwise.
- Do not add a browser-side admin/editor that embeds write tokens or bypasses authentication.
- No download tracking or Telegram integration without explicit privacy and configuration approval.
- Verify the deployed page and print output; a successful GitHub commit is not deployment proof.
