# Flight-price-notifier

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2c3b406b-c9ed-434f-966d-fc525d58bd9d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deployment

This is a plain Vite + React single-page app. `npm run build` produces a static
bundle in `dist/`, ready for any static host. The included `vercel.json`
configures Vercel's build and the SPA fallback (deep links like `/app`
resolve to `index.html` client-side). Authentication runs directly against
Supabase Auth via `@supabase/supabase-js` — set `VITE_SUPABASE_URL` and
`VITE_SUPABASE_PUBLISHABLE_KEY` in the deployment environment (see
`src/integrations/supabase/client.ts`).
