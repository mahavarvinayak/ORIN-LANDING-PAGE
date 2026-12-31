# ORIN website

The landing page and supporting pages for ORIN, by THE PI LAB.
Built with TanStack Start, React, TypeScript and Tailwind CSS.

## Run it

You need Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

Open the address the terminal prints. `npm run build` makes the production build.

## Where things are

- `src/routes/index.tsx`: the landing page
- `src/routes/`: every other page
- `src/components/site/`: header, footer, videos and app screens
- `src/site.css`: layout. `src/motion.css`: all animation. `src/styles.css`: colours and fonts
- `src/assets/`: pictures and the two videos
- `src/lib/agents.ts`: agent names and descriptions

## Request access form

The form posts straight from the visitor's browser to Web3Forms, which emails every request to
hello@thepilab.in. It does not use Supabase or Lovable.

1. Create a free access key for hello@thepilab.in at https://web3forms.com.
2. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_ACCESS_KEY` to that key.
3. Add the same variable to the hosting project's environment variables before building: Vite
   bakes `VITE_*` values in at build time, so restart `npm run dev` or rebuild after a change.
