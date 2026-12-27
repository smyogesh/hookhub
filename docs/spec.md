# HookHub — MVP Specification

> Status: Draft v0.1 · Last updated: 2026-12-27

## 1. Overview

**HookHub** is a website where people can find and browse open-source **Claude Code hooks**.

**The problem:** the community shares hooks across many GitHub repositories, awesome-lists and blog posts. Nobody has gathered them in one place to browse, so it's hard to find a hook for a given job, such as blocking dangerous shell commands or formatting code after each edit.

**The MVP solution:** a single page that shows a curated list of hooks in a grid. Each hook links to the GitHub repository it comes from.

**Target users:** Claude Code users, from individual developers to teams, who want ready-made hooks to automate their workflow or add guardrails to it.

## 2. Background: What is a Claude hook?

Claude Code hooks are user-defined **shell commands, HTTP endpoints or LLM prompts** that run automatically at set points in a Claude Code session. They are configured in `settings.json` (user, project or local scope). Hooks give you deterministic control: certain actions always happen, rather than depending on the model to choose to do them.

Hook events (lifecycle points) include:

| Cadence | Events |
|---|---|
| Once per session | `SessionStart`, `SessionEnd` |
| Once per turn | `UserPromptSubmit`, `Stop`, `StopFailure` |
| Per tool call | `PreToolUse`, `PostToolUse`, `PostToolUseFailure`, `PermissionRequest`, `PermissionDenied` |
| Other | `Notification`, `SubagentStop`, `PreCompact` |

Tool events can be narrowed with a **matcher**, such as `Edit|Write` or `Bash`. A `PreToolUse` hook can deny a tool call, for example to block `rm -rf` or edits to protected files. A `PostToolUse` hook runs after a tool succeeds, for example to run Prettier on the edited file.

Common uses in the community: safety guardrails, auto-formatting and linting, git protection and checkpoints, desktop or Slack notifications, logging and observability, and context injection at session start.

Official docs: https://code.claude.com/docs/en/hooks

## 3. MVP Scope

### In scope
- One public page (`/`) that shows every hook in a **responsive grid of cards**.
- Each card shows the four required fields:
  1. **Name**
  2. **Category**, as a badge
  3. **Description**
  4. **Link to the GitHub repo**, as a "View on GitHub" link that opens in a new tab
- Hook data comes from a curated static data file in the repository.
- Light and dark mode, following the system preference.

### Out of scope (for later)
- Search, filtering by category, sorting
- Hook detail pages
- User accounts, authentication, community submissions through the UI
- Live GitHub data (stars, last commit, README), GitHub API integration
- Install commands or copy-paste config snippets
- Database or CMS
- Analytics

## 4. Data Model

```ts
// lib/types.ts
export const HOOK_CATEGORIES = [
  "Security",
  "Code Quality",
  "Git",
  "Notifications",
  "Logging",
  "Context",
  "Testing",
  "Other",
] as const;

export type HookCategory = (typeof HOOK_CATEGORIES)[number];

export interface Hook {
  /** Unique, URL-safe slug, e.g. "block-dangerous-commands" */
  id: string;
  /** Human-readable name shown as the card title */
  name: string;
  /** One of the fixed categories */
  category: HookCategory;
  /** 1–2 sentence summary, ≤ 200 characters */
  description: string;
  /** Full https URL of the GitHub repository (or a path inside it) */
  repoUrl: string;
}
```

**Validation rules** (enforced by TypeScript and by review):
- `id` is unique across the dataset.
- `category` must be a value from `HOOK_CATEGORIES`. The type union guarantees this at compile time.
- `repoUrl` starts with `https://github.com/`.
- `description` is plain text, with no markdown or HTML.

## 5. Categories

| Category | Typical hooks |
|---|---|
| **Security** | Block dangerous shell commands, protect secrets and `.env` files, restrict file paths |
| **Code Quality** | Auto-format (Prettier, Black, gofmt) and lint after edits, type-check |
| **Git** | Branch protection, auto-checkpoint or commit, safe squashing |
| **Notifications** | Desktop, sound, Slack or ntfy alerts when Claude stops or needs input |
| **Logging** | Log tool calls and prompts, audit trails, cost and usage tracking |
| **Context** | Inject project context at `SessionStart`, prompt enrichment, pre-compact backups |
| **Testing** | Run tests after edits, block `Stop` until tests pass |
| **Other** | Anything that doesn't fit above |

## 6. Data Source

- One file, **`data/hooks.ts`**, exports `hooks: Hook[]`. It is committed to the repo and curated by hand.
- No runtime network requests. The data is bundled at build time.
- The seed dataset has **~10–15 hooks** covering at least 5 categories. It is drawn from open-source collections such as:
  - https://github.com/karanb192/claude-code-hooks — safety, automation and notification hooks (plugin marketplace)
  - https://github.com/hasna/open-hooks — library of ~30 individually installable hooks
  - https://github.com/CodyLunders/claude-code-hooks-library — hooks grouped by category (security, quality, …)
  - https://github.com/wangbooth/Claude-Code-Guardrails — branch protection, auto-checkpointing, safe squashing
  - https://github.com/shanraisshan/claude-code-hooks — hooks and best-practice examples
  - https://github.com/ithiria894/awesome-claude-code-hooks — curated list of hooks (good source for discovery)
  - https://github.com/hesreallyhim/awesome-claude-code — broader awesome-list that includes a hooks section

Before adding an entry, curators should check that the repo exists, is public, has an open-source license and really contains the hook. Where possible, link to the hook's own folder or file rather than the repo root.

Example entry:

```ts
{
  id: "claude-code-guardrails",
  name: "Claude Code Guardrails",
  category: "Git",
  description:
    "Protective hooks that prevent accidental code loss via branch protection, automatic checkpointing and safe commit squashing.",
  repoUrl: "https://github.com/wangbooth/Claude-Code-Guardrails",
}
```

## 7. UI / UX

### Page layout (`/`)
1. **Header**: "HookHub" wordmark and a tagline, e.g. *"Discover open-source hooks for Claude Code."* Optionally a hook count ("14 hooks").
2. **Grid**: one card per hook.
3. **Footer** (minimal): a short note about what Claude hooks are, with a link to the official docs.

### Grid
- Responsive columns: **1** (mobile) → **2** (`sm`) → **3** (`lg`) → **4** (`xl`).
- Consistent gap. Cards in a row stretch to equal height.
- Default order: alphabetical by `name`.

### Hook card
```
┌───────────────────────────────┐
│ [Security]                    │  ← category badge
│ Block Dangerous Commands      │  ← name (heading)
│ Prevents rm -rf, force-push…  │  ← description (clamped to 3 lines)
│                               │
│ View on GitHub ↗              │  ← external link
└───────────────────────────────┘
```
- The category badge has a distinct color per category, readable in both light and dark mode.
- The link opens in a new tab with `target="_blank" rel="noopener noreferrer"`.
- Hover and focus: subtle border or shadow change. Visible focus ring for keyboard users.

### Empty state
If `hooks` is empty, show a friendly message ("No hooks yet — check back soon.") in place of the grid.

### Accessibility
- Semantic markup: the grid is a `<ul>` and each card is an `<li>` containing an `<article>`. The name is a heading (`<h2>`).
- The link's accessible name includes the hook name, e.g. `aria-label="View Block Dangerous Commands on GitHub (opens in new tab)"`.
- Color contrast meets WCAG AA. The badge text doesn't rely on color alone.

### Theming
- Use the existing CSS variables and `@theme inline` tokens in `app/globals.css`. Light and dark mode switch via `prefers-color-scheme`.
- Fonts: Geist Sans for body text, Geist Mono optionally for badges.

## 8. Technical Approach

- **Stack:** Next.js 16.5 (App Router), React 19.3, TypeScript (strict), Tailwind CSS v4. All of this is already set up.
- **Rendering:** `app/page.tsx` is a **Server Component** that imports the static `hooks` array and renders the grid. The data is static, so the page prerenders fully. No Suspense boundaries or `"use cache"` are needed under `cacheComponents`. No client components are needed for the MVP.
- **File structure:**
  ```
  app/
    layout.tsx        # update metadata (title "HookHub", description)
    page.tsx          # replace boilerplate: header + <HookGrid hooks={hooks} />
    globals.css       # add any badge color tokens
  components/
    HookGrid.tsx      # responsive grid + empty state
    HookCard.tsx      # single card
  data/
    hooks.ts          # curated seed data
  lib/
    types.ts          # Hook, HookCategory, HOOK_CATEGORIES
  docs/
    spec.md           # this file
  ```
- **Imports** use the `@/*` alias (e.g. `@/data/hooks`, `@/components/HookCard`).
- Remove the boilerplate `next.svg` / `vercel.svg` usage from the page.
- Before writing Next.js code, read the bundled docs in `node_modules/next/dist/docs/` (per `AGENTS.md`).

## 9. Acceptance Criteria

- [ ] Visiting `/` shows a grid with one card per entry in `data/hooks.ts`.
- [ ] Every card shows name, category badge, description and a "View on GitHub" link.
- [ ] Each link points to the correct `repoUrl` and opens in a new tab with `rel="noopener noreferrer"`.
- [ ] The grid shows 1 / 2 / 3 / 4 columns at the mobile / `sm` / `lg` / `xl` breakpoints.
- [ ] The page looks correct in both light and dark mode.
- [ ] The empty state renders when the dataset is empty.
- [ ] The seed data contains ≥ 10 hooks across ≥ 5 categories, all with valid public GitHub URLs.
- [ ] Keyboard navigation reaches every link and the focus ring is visible.
- [ ] `npm run build` and `npm run lint` pass with no errors.

## 10. Future Enhancements

1. **Search and category filter**: a client-side text search plus category chips, synced to URL search params.
2. **Hook detail page** (`/hooks/[id]`): event(s), matcher, an example `settings.json` snippet, install steps, README excerpt.
3. **Richer metadata**: `events: HookEvent[]`, `language`, `author`, `license`, `tags`.
4. **GitHub integration**: stars, last updated and license via the GitHub API, cached with `"use cache"` and revalidated on a schedule.
5. **Community submissions**: a "Submit a hook" flow, first through PRs to `data/hooks.ts` and later through a form with moderation.
6. **Sorting**: by name, stars or recently added.
7. **Persistence**: move from the static file to a database once submissions exist.

## 11. References

- Claude Code hooks guide: https://code.claude.com/docs/en/hooks-guide
- Claude Code hooks reference: https://code.claude.com/docs/en/hooks
- awesome-claude-code-hooks: https://github.com/ithiria894/awesome-claude-code-hooks
- awesome-claude-code: https://github.com/hesreallyhim/awesome-claude-code
- karanb192/claude-code-hooks: https://github.com/karanb192/claude-code-hooks
- hasna/open-hooks: https://github.com/hasna/open-hooks
- CodyLunders/claude-code-hooks-library: https://github.com/CodyLunders/claude-code-hooks-library
- wangbooth/Claude-Code-Guardrails: https://github.com/wangbooth/Claude-Code-Guardrails
- shanraisshan/claude-code-hooks: https://github.com/shanraisshan/claude-code-hooks
