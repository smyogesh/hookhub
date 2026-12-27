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
