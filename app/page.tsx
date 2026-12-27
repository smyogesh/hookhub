import { HookGrid } from "@/components/HookGrid";
import { hooks } from "@/data/hooks";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans dark:bg-black">
      <header className="mx-auto w-full max-w-7xl px-6 pt-16 pb-10 sm:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          HookHub
        </h1>
        <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
          Discover open-source hooks for Claude Code.
        </p>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {hooks.length} {hooks.length === 1 ? "hook" : "hooks"}
        </p>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-6 pb-16 sm:px-8">
        <HookGrid hooks={hooks} />
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <p className="mx-auto max-w-7xl px-6 py-8 text-sm text-zinc-600 sm:px-8 dark:text-zinc-400">
          Claude Code hooks are shell commands, HTTP endpoints or prompts that
          run automatically at set points in a Claude Code session.{" "}
          <a
            href="https://code.claude.com/docs/en/hooks"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded font-medium text-zinc-900 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:text-zinc-100 dark:focus-visible:outline-blue-400"
          >
            Read the official docs
            <span className="sr-only"> (opens in new tab)</span>
          </a>
          .
        </p>
      </footer>
    </div>
  );
}
