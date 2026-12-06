# loadsheet

loadsheet reads the session transcripts already on this machine (Claude Code, Codex, Pi and others) and answers from them. Nothing leaves the machine.

| The user asks | Run |
| --- | --- |
| What loads into context, and what is unused | `npx loadsheet` |
| The same for one harness, item by item | `npx loadsheet claude` |
| Tokens, cost, compactions, sessions per project or model | `npx loadsheet usage` |
| One specific question: `spend-share`, `skill-weight`, `subagent-cost`, `first-turn-context`, `cost-per-merged-pull` | `npx loadsheet usage query <id>` |
| What a skill pack weighs before installing it | `npx loadsheet <dir or GitHub URL>` |
| Their recent prompts and each session's last reply | `npx @loadsheet/history --since 7d --out -` |
| Their other machines too | `npx loadsheet --fleet` |
| A recap of their last days with agents | `npx loadsheet wrapped` |

Add `--json` for data you will process, and `--days <n>` for another window. `npx loadsheet usage query --help` lists every query id.

The answer quotes numbers from the run, with the window they cover. Every fix loadsheet suggests goes to the user as a command; apply it only when they accept it.

Docs: https://loadsheet.dev/docs
