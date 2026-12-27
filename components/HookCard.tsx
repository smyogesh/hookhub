import type { Hook, HookCategory } from "@/lib/types";

const BADGE_STYLES: Record<HookCategory, string> = {
  Security:
    "bg-red-50 text-red-800 ring-red-600/20 dark:bg-red-950/60 dark:text-red-200 dark:ring-red-400/30",
  "Code Quality":
    "bg-violet-50 text-violet-800 ring-violet-600/20 dark:bg-violet-950/60 dark:text-violet-200 dark:ring-violet-400/30",
  Git: "bg-orange-50 text-orange-800 ring-orange-600/20 dark:bg-orange-950/60 dark:text-orange-200 dark:ring-orange-400/30",
  Notifications:
    "bg-amber-50 text-amber-800 ring-amber-600/20 dark:bg-amber-950/60 dark:text-amber-200 dark:ring-amber-400/30",
  Logging:
    "bg-sky-50 text-sky-800 ring-sky-600/20 dark:bg-sky-950/60 dark:text-sky-200 dark:ring-sky-400/30",
  Context:
    "bg-teal-50 text-teal-800 ring-teal-600/20 dark:bg-teal-950/60 dark:text-teal-200 dark:ring-teal-400/30",
  Testing:
    "bg-green-50 text-green-800 ring-green-600/20 dark:bg-green-950/60 dark:text-green-200 dark:ring-green-400/30",
  Other:
    "bg-zinc-100 text-zinc-700 ring-zinc-500/20 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-400/30",
};

export function HookCard({ hook }: { hook: Hook }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-zinc-300 hover:shadow-md focus-within:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 dark:focus-within:border-zinc-600">
      <span
        className={`w-fit rounded-md px-2 py-0.5 font-mono text-xs font-medium ring-1 ring-inset ${BADGE_STYLES[hook.category]}`}
      >
        {hook.category}
      </span>
      <h2 className="mt-3 text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
        {hook.name}
      </h2>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
        {hook.description}
      </p>
      <a
        href={hook.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${hook.name} on GitHub (opens in new tab)`}
        className="mt-auto inline-flex w-fit items-center gap-1 rounded pt-4 text-sm font-medium text-zinc-900 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-100 dark:focus-visible:outline-blue-400"
      >
        View on GitHub
        <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
