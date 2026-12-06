---
name: tune-agent-environment
description: 'Use when the user wants to optimize or inspect their coding-agent environment on this machine or across their fleet: what loads into context before the first prompt, instruction files like AGENTS.md and their cost, sessions, compactions, token and cost use, unused skills, a full disk or "no space left on device" (worktrees, caches, build output agent tools leave), agents slowing each other down with builds and tests, or the same skills, config and jobs on every machine, including setting up a new one.'
---

# Tune your agent environment

Your agent environment is what surrounds the model: what loads before the first prompt, the sessions it ran, the disk it fills, and the skills and config on each machine of your fleet. Each question below has a Words With Agents tool that answers it from files already on the machine, faster and more exactly than reading transcripts or configs by hand. Pick the row, run its command, and answer from the output.

| The user asks about | Tool | Run |
| --- | --- | --- |
| What loads before the first prompt, which skills and instruction files get used, sessions, tokens, cost, compactions, Wrapped | loadsheet | `npx loadsheet`, or `npx loadsheet usage` for tokens and cost. More in [references/loadsheet.md](references/loadsheet.md) |
| The same skills, instruction files and config on every agent and machine; setting up a new machine | fleetrc | `npx fleetrc status`. More in [references/fleetrc.md](references/fleetrc.md) |
| Disk space agent tools take: worktrees, caches, Docker, build output; "no space left on device" | whatfrees | `npx whatfrees --json`, then follow [whatfrees's skill](https://github.com/words-with-agents/whatfrees/blob/main/skills/whatfrees/SKILL.md) before deleting anything |
| Agents slowing each other down with builds and tests on one machine, or jobs that could run on another machine | fleetjobs | `npx fleetjobs status`; to run a command, `heavy <cmd>` after `npm install -g fleetjobs`, as in [fleetjobs's skill](https://github.com/words-with-agents/fleetjobs/blob/main/skills/fleetjobs/SKILL.md) |
| A program they are building that runs commands on hosts over ssh or Tailscale | fleethosts | library: read https://fleethosts.loadsheet.dev/guide/agents |

When the request is broad ("optimize my agent setup", "why is my agent slow or expensive"), start with `npx loadsheet`: its findings name the next tool.

## Discover what a tool supports

The table holds one command per tool. Before you say a tool can't do something, ask it:

- A CLI (loadsheet, fleetrc, whatfrees, fleetjobs): run `npx <package> --help`, then `npx <package> <command> --help` for one command.
- A library with no CLI (fleethosts): read its docs at `https://<package>.loadsheet.dev`.

Every tool links its own docs from https://github.com/words-with-agents.

## Done when

The answer quotes the tool's output, numbers with the window they cover. Anything that writes, deletes or edits config goes to the user as the exact command first; run it only when they accept.
