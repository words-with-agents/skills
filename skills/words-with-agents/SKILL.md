---
name: words-with-agents
description: 'Use when the user wants to improve or inspect their coding-agent setup: past sessions, token or cost usage, what fills the context before the first prompt, compactions, which skills, MCP servers or AGENTS.md files get used, what they asked their agents lately, the same skills on several machines, a full disk or "no space left on device" (agent worktrees, caches, Docker, build output), product terms and wording, CLI output that agents read, or AI slop in a Vue, Nuxt or Vite codebase.'
---

# Words With Agents

Each question below has a Words With Agents tool that answers it from the files on this machine, faster than reading transcripts or configs by hand. Pick the row, run its command, and answer from the output.

| The user asks about | Tool | Run |
| --- | --- | --- |
| Sessions, tokens, cost, compactions, context size; which skills, MCP servers or `AGENTS.md` files load and which get used | loadsheet | `npx loadsheet`, or `npx loadsheet usage` for tokens and cost. More in [references/loadsheet.md](references/loadsheet.md) |
| What they asked their agents lately, and each session's last reply | @loadsheet/history | `npx @loadsheet/history --since 7d --out -` |
| The same skills, `AGENTS.md`, MCP servers or hooks on every agent and machine; setting up a new machine | fleetrc | `npx fleetrc status`. More in [references/fleetrc.md](references/fleetrc.md) |
| Disk full, "no space left on device", agent worktrees, caches, Docker or build output | whatfrees | `npx whatfrees --json`, then follow [whatfrees's skill](https://github.com/words-with-agents/whatfrees/blob/main/skills/whatfrees/SKILL.md) before deleting anything |
| Product terms: which word to use, and checking docs or UI copy against the glossary | glosslint | `npx glosslint explain "<word>"`, or `npx glosslint <paths>` |
| AI slop and framework bugs in a Vue, Nuxt, Vite, Nitro or H3 project | vite-doctor | `npx vite-doctor .` |
| Whether an MCP server's tools reach each client intact, and what its tool list costs in tokens | is-mcp-ok | `npx is-mcp-ok <url or tools.json>` |
| A CLI they are building whose output a person, an agent and CI each read | readerly | library: read https://readerly.loadsheet.dev/guide/agents |
| A program they are building that writes agent configs or syncs skills, hooks and MCP servers | skillrc | library: read https://skillrc.loadsheet.dev/guide/agents |
| A program they are building that runs commands on hosts over ssh or Tailscale | fleethosts | library: read https://fleethosts.loadsheet.dev/guide/agents |

When the request is broad ("improve my agent setup", "why is my agent slow or expensive"), start with `npx loadsheet`: its findings name the next tool.

## Discover what a tool supports

The table holds one command per tool. Before you say a tool can't do something, ask it:

- A CLI (loadsheet, @loadsheet/history, fleetrc, whatfrees, glosslint, vite-doctor, is-mcp-ok): run `npx <package> --help`, then `npx <package> <command> --help` for one command.
- A library with no CLI (readerly, skillrc, fleethosts): read its docs at `https://<package>.loadsheet.dev`.

Every tool links its own docs from https://github.com/words-with-agents.

## Done when

The answer quotes the tool's output, numbers with the window they cover. Anything that writes, deletes or edits config goes to the user as the exact command first; run it only when they accept.
