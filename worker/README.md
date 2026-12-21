# ABBS AI API

A small Cloudflare Worker that securely connects the static Vite portfolio to the OpenAI Responses API.

## Deploy

1. Install Wrangler: `npm install -g wrangler`
2. Authenticate: `wrangler login`
3. From this folder, add the API key as a Worker secret (never put it in Vite variables):
   `wrangler secret put OPENAI_API_KEY`
4. Deploy: `wrangler deploy`
5. Copy the Worker URL into the portfolio repository's GitHub Actions variable `VITE_ABBS_AI_ENDPOINT`, for example:
   `https://abbs-ai-api.<your-account>.workers.dev/api/chat?site=portfolio`
6. Add the same variable to local `.env.local` for development.
7. Re-run the portfolio GitHub Actions workflow so the endpoint is compiled into the static site.

## Health check

Open `https://<worker-host>/health?site=portfolio`. It should return `{"status":"ok","service":"abbs-ai"}`.

## Security

- The OpenAI key is a Cloudflare Worker secret and never reaches the browser.
- The Worker validates the site and browser origin, limits request size and message length, and disables response storage.
- Add an explicit site entry and allowed origin in `src/index.js` before reusing the API for another website.
- Set usage limits and billing alerts in the OpenAI project. Consider adding Cloudflare Turnstile and a Durable Object rate limiter before promoting the widget widely.
