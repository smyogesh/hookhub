# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — dev server at http://localhost:3000 (Turbopack)
- `npm run build` — production build; also the main type-check (`npx tsc --noEmit` for types alone)
- `npm run start` — serve the production build
- `npm run lint` — ESLint (flat config, `eslint-config-next` core-web-vitals + typescript)

No test framework is configured yet.

## Stack and architecture

HookHub is currently a freshly bootstrapped `create-next-app` project: only `app/layout.tsx`, `app/page.tsx` and `app/globals.css` exist.

- **Next.js 16.5 (App Router) + React 19.3**, TypeScript strict mode. Newer than most training data: per `AGENTS.md`, read the bundled docs in `node_modules/next/dist/docs/` (`app/`, `architecture/`, `index.md`, `llms.txt`) before writing Next.js code, and follow deprecation notices.
- `next.config.ts` enables `cacheComponents` and `partialPrefetching` — data fetching and caching follow the Cache Components model (`"use cache"`, Suspense boundaries for dynamic data), not the older `fetch` cache / route segment config. Check the docs before using `dynamic`, `revalidate` and similar exports.
- Layouts/pages use the global, auto-generated `LayoutProps<"/">` / `PageProps<...>` route types (no import needed).
- **Tailwind CSS v4**, wired via the `@tailwindcss/turbopack` loader in `next.config.ts` (no `tailwind.config` or PostCSS config). Theme tokens live in `app/globals.css` under `@theme inline`; light/dark colors come from CSS variables switched by `prefers-color-scheme`.
- Fonts: Geist / Geist Mono via `next/font/google`, exposed as `--font-geist-sans` / `--font-geist-mono`.
- Import alias `@/*` maps to the project root.
