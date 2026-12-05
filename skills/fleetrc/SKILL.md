---
name: fleetrc
description: Use when the user's agent setup spans more than one machine: the same skills, AGENTS.md, subagents, MCP servers or hooks on every machine, a new machine to set up, skills that differ between hosts, or one command to run on every host.
---

# fleetrc

fleetrc keeps one manifest (`.fleetrc/manifest.json` in a git repository) and syncs it to every agent on every machine, when a session starts or on a timer.

## Pick the command

| The user asks | Run |
| --- | --- |
| Why skills differ, or whether this machine is current | `npx fleetrc status`, then `npx fleetrc doctor` |
| Skills on this machine and their sources | `npx fleetrc list` |
| Add a skill source | `npx fleetrc add <owner/repo>` |
| Set up a new machine | `npx fleetrc fleet init <host>` |
| Sync every machine | `npx fleetrc fleet sync` |
| Run one command on every machine | `npx fleetrc fleet run -- <command>` |
| fleetrc is not set up here yet | follow https://raw.githubusercontent.com/words-with-agents/fleetrc/main/docs/agent-setup.md |

Run `--dry-run` first on anything that writes, and show the user what it would change.

## Done when

`npx fleetrc fleet status` shows every machine current, or names the ones that are not and why.

Docs: https://fleetrc.loadsheet.dev
