import type { Hook } from "@/lib/types";
import { HookCard } from "@/components/HookCard";

export function HookGrid({ hooks }: { hooks: Hook[] }) {
  if (hooks.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-zinc-300 px-6 py-16 text-center text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
        No hooks yet — check back soon.
      </p>
    );
  }

  const sorted = [...hooks].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {sorted.map((hook) => (
        <li key={hook.id}>
          <HookCard hook={hook} />
        </li>
      ))}
    </ul>
  );
}
