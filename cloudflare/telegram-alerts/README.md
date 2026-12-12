# CV Telegram Activity Alerts

This Worker sends a Telegram message when:
- a browser session successfully loads the CV page (once per tab session);
- a visitor presses either CV print/download button.

## Important accuracy limits

- A browser print dialog / Save as PDF button click is a **download/print request**, not proof that a PDF was successfully saved.
- Browser-native actions such as Ctrl+P, screenshots, copying text, Save Page, or downloading repository files directly are not reliably observable by this static-site integration.
- A page-view event is a browser page load, not a verified human visitor. Crawlers and preview bots may also load the page.
- The Worker does not send visitor IP addresses or full user-agent strings to Telegram.

## Configure

1. Set `ALLOWED_ORIGIN` in `wrangler.toml` to the exact origin of the deployed CV, without a trailing slash.
2. Create a Telegram bot with BotFather and obtain its bot token. Start a chat with the bot and obtain the destination chat ID.
3. Deploy from this directory:
   ```sh
   npx wrangler login
   npx wrangler secret put TELEGRAM_BOT_TOKEN
   npx wrangler secret put TELEGRAM_CHAT_ID
   npx wrangler deploy
   ```
   Never commit either secret to GitHub or place them in frontend JavaScript.
4. Copy the deployed Worker URL and set it as the value of the `cv-activity-endpoint` meta tag in the CV site's `index.html`.
5. Deploy the CV site and test a page load and both print/download buttons.

## Security notes

The endpoint checks the exact browser Origin and accepts only two event types. CORS is not authentication: non-browser clients can forge requests and Origin headers. Before treating alerts as abuse-resistant, add a Cloudflare rate-limiting rule for this Worker and monitor Telegram delivery. Keep the Worker endpoint URL public; keep the Telegram bot token and chat ID secret.
