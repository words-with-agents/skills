---
name: loadsheet
description: Use when the user asks about their past agent sessions on this machine: token or cost usage, context size, compactions, which skills, MCP servers or AGENTS.md files get used, how harnesses or models compare, or what they asked their agents lately.
---

# loadsheet

loadsheet reads the session transcripts already on this machine (Claude Code, Codex, Pi and others) and answers from them. Nothing leaves the machine.

## Pick the command

| The user asks | Run |
| --- | --- |
| What loads into context, and what is unused | `npx loadsheet` |
| The same for one harness, item by item | `npx loadsheet claude` |
| Tokens, cost, compactions, sessions per project or model | `npx loadsheet usage` |
| One specific question: `spend-share`, `skill-weight`, `subagent-cost`, `first-turn-context`, `cost-per-merged-pull` | `npx loadsheet usage query <id>` |
| Their recent prompts and each session's last reply | `npx @loadsheet/history --since 7d --out -` |
| Their other machines too | `npx loadsheet --fleet` |

Add `--json` for data you will process, and `--days <n>` for another window.

## Done when

The answer quotes numbers from the run, with the window they cover. Every fix loadsheet suggests goes to the user as a command; apply it only when they accept it.

Docs: https://loadsheet.dev/docs
