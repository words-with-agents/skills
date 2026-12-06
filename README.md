# Words With Agents skills

One agent skill, `tune-agent-environment`, for optimizing your coding-agent environment on this machine or across your fleet. It loads by itself when you ask what fills your context before the first prompt, how many tokens and how much money your sessions use, which skills go unused, how much disk your agent tools take, or how to keep the same skills, config and jobs on every machine. It maps each question to one command and tells the agent how to ask each tool what it supports.

| Tool | Answers |
| --- | --- |
| [loadsheet](https://github.com/words-with-agents/loadsheet) | What loads into context, what gets used, sessions, tokens, cost and compactions per project and model, and your Wrapped. `@loadsheet/history` exports your prompts. |
| [whatfrees](https://github.com/words-with-agents/whatfrees) | What deleting each thing agent tools left on the disk frees, and whether it's safe. |
| [fleetrc](https://github.com/words-with-agents/fleetrc) | The same skills and config on every agent and machine of your fleet. |
| [fleetjobs](https://github.com/words-with-agents/fleetjobs) | Builds and tests that run on whichever machine finishes them first. |
| [fleethosts](https://github.com/words-with-agents/fleethosts) | A library for programs that run commands on hosts over ssh and Tailscale. |

## Install

```sh
npx skills add words-with-agents/skills
```

To keep it current with [fleetrc](https://github.com/words-with-agents/fleetrc), add this source to your manifest:

```json
{ "id": "wwa", "git": "words-with-agents/skills" }
```

## Contributing

A tool joins the router when its need does not announce itself, so an agent would not reach for it unprompted. Add one row to the table in `skills/tune-agent-environment/SKILL.md` and its trigger to the description; link the tool's docs instead of restating them. `node eval/run.mjs` checks that the description still triggers on the prompts in `eval/prompts.json`, through `claude -p` with your Claude Code login.

## License

[MIT](./LICENSE)
