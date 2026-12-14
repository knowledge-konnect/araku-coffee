# Araku Coffee

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploy to Cloudflare Workers

The production build uses Nitro's Cloudflare Workers preset and writes the Worker and static assets to `.output`.

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in the environment used to build. In the Cloudflare Worker settings, add the runtime variables `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`. Add `SUPABASE_SERVICE_ROLE_KEY` as a Worker secret only if the related server feature is enabled. Keep secret values out of the repository.

```sh
npm run cloudflare:dev
npm run cloudflare:deploy
```

These commands build the app first, then run Wrangler against the generated `.output/server/wrangler.json` configuration. Authenticate Wrangler with `npx wrangler login` before deploying.
