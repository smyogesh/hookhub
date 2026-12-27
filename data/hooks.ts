import type { Hook } from "@/lib/types";

const KB = "https://github.com/karanb192/claude-code-hooks/tree/main/plugins";

export const hooks: Hook[] = [
  {
    id: "block-dangerous-commands",
    name: "Block Dangerous Commands",
    category: "Security",
    description:
      "PreToolUse guard for Bash that blocks rm -rf ~, fork bombs, curl | sh and force-pushes to main before they run, with three safety levels.",
    repoUrl: `${KB}/block-dangerous-commands`,
  },
  {
    id: "protect-secrets",
    name: "Protect Secrets",
    category: "Security",
    description:
      "Denies any tool call that would read, modify or exfiltrate .env files, SSH keys, cloud credentials or keystores.",
    repoUrl: `${KB}/protect-secrets`,
  },
  {
    id: "config-guard",
    name: "Config Guard",
    category: "Security",
    description:
      "Stops the agent from tampering with its own guardrails: settings.json, hook scripts, installed plugins and MCP config. Reads always pass.",
    repoUrl: `${KB}/config-guard`,
  },
  {
    id: "git-safety",
    name: "Git Safety",
    category: "Git",
    description:
      "Branch-aware git guardrails that deny pushes to main, protected-branch deletion and destructive gh CLI actions like repo delete.",
    repoUrl: `${KB}/git-safety`,
  },
  {
    id: "auto-stage",
    name: "Auto Stage",
    category: "Git",
    description:
      "Automatically runs git add on files after Claude edits or writes them, so changes are staged and ready to review.",
    repoUrl: `${KB}/auto-stage`,
  },
  {
    id: "claude-code-guardrails",
    name: "Claude Code Guardrails",
    category: "Git",
    description:
      "Protective hooks that prevent accidental code loss via branch protection, automatic checkpointing and safe commit squashing.",
    repoUrl: "https://github.com/wangbooth/Claude-Code-Guardrails",
  },
  {
    id: "format-code",
    name: "Format Code",
    category: "Code Quality",
    description:
      "Formats files Claude edits with ruff and Prettier right after each change.",
    repoUrl: `${KB}/format-code`,
  },
  {
    id: "protect-tests",
    name: "Protect Tests",
    category: "Testing",
    description:
      "Stops “fake green” test-gaming by blocking the agent from deleting, renaming away or skip-disabling tests, across pytest, Jest, Go and more.",
    repoUrl: `${KB}/protect-tests`,
  },
  {
    id: "notify-permission",
    name: "Notify Permission",
    category: "Notifications",
    description:
      "Posts a Slack card to your webhook when Claude Code needs approval, is idle or is waiting for you to choose.",
    repoUrl: `${KB}/notify-permission`,
  },
  {
    id: "voice-hooks",
    name: "Voice Hooks",
    category: "Notifications",
    description:
      "Plays a spoken sound cue on each hook event, so you hear when Claude starts, finishes or needs your input.",
    repoUrl: "https://github.com/shanraisshan/claude-code-hooks",
  },
  {
    id: "session-logger",
    name: "Session Logger",
    category: "Logging",
    description:
      "Writes local Markdown notes for each session, with prompts, tool calls and shell commands, and best-effort redaction.",
    repoUrl: `${KB}/session-logger`,
  },
  {
    id: "context-hogs",
    name: "Context Hogs",
    category: "Logging",
    description:
      "A per-file context-cost leaderboard that attributes each tool result's tokens to the files it loaded.",
    repoUrl: `${KB}/context-hogs`,
  },
  {
    id: "dead-end-registry",
    name: "Dead-End Registry",
    category: "Context",
    description:
      "Remembers approaches you tried and reverted, and warns before Claude retries them, through a prompt-submit card.",
    repoUrl: `${KB}/dead-end-registry`,
  },
  {
    id: "claude-code-hooks-library",
    name: "Claude Code Hooks Library",
    category: "Other",
    description:
      "55 plug-and-play hooks for security, quality, git, logging and notifications, with an installer that merges them into settings.json.",
    repoUrl: "https://github.com/CodyLunders/claude-code-hooks-library",
  },
];
