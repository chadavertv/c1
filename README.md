# Chadaver.gg

A Vite + React + TypeScript + Tailwind starter for the Chadaver.gg landing page.

## Local run

```bash
npm install
npm run dev
```

## Production build

```bash
npm install
npm run build
```

## Cloudflare Pages

Use these exact settings:

- **Root directory:** leave blank
- **Build command:** `npm run build`
- **Build output directory:** `dist`

Optional environment variable if Cloudflare uses the wrong Node version:

- `NODE_VERSION=20`

## Repo layout

Make sure these files are at the top level of the Git repo:

- `package.json`
- `src/`
- `public/`
- `vite.config.ts`
- `tsconfig.json`

If those files are at the repo root, Cloudflare Root directory should stay empty.
