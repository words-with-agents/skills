# Words With Agents skills

One agent skill, `words-with-agents`, that tells your agent which [Words With Agents](https://github.com/words-with-agents) tool to reach for. It loads by itself when you ask about your agent setup: sessions, tokens, cost, context, skills, MCP servers, `AGENTS.md`, several machines, a full disk, product terms, CLI output for agents or AI slop. It maps each question to one command and tells the agent how to ask each tool what it supports.

| Tool | Answers |
| --- | --- |
| [loadsheet](https://github.com/words-with-agents/loadsheet) | What loads into context, what gets used, tokens, cost and compactions per project and model. `@loadsheet/history` exports your prompts. |
| [fleetrc](https://github.com/words-with-agents/fleetrc) | The same skills, instructions and MCP servers on every agent and machine. |
| [whatfrees](https://github.com/words-with-agents/whatfrees) | What deleting each thing on a full disk frees, and whether it's safe. |
| [glosslint](https://github.com/words-with-agents/glosslint) | Product terms in code, docs and UI copy. |
| [vite-doctor](https://github.com/words-with-agents/vite-doctor) | AI slop and framework bugs in Vue, Nuxt, Vite, Nitro and H3 projects. |
| [is-mcp-ok](https://github.com/words-with-agents/is-mcp-ok) | What each MCP client does with a server's tools. |
| [readerly](https://github.com/words-with-agents/readerly), [skillrc](https://github.com/words-with-agents/skillrc), [fleethosts](https://github.com/words-with-agents/fleethosts) | Libraries for building CLIs that agents read, agent config sync, and ssh fleets. |

## Install

```sh
npx skills add words-with-agents/skills
```

To keep it current with [fleetrc](https://github.com/words-with-agents/fleetrc), add this source to your manifest:

```json
{ "id": "wwa", "git": "words-with-agents/skills" }
```

## Contributing

A tool joins the router when its need does not announce itself, so an agent would not reach for it unprompted. Add one row to the table in `skills/words-with-agents/SKILL.md` and its trigger to the description; link the tool's docs instead of restating them. `node eval/run.mjs` checks that the description still triggers on the prompts in `eval/prompts.json`, through `claude -p` with your Claude Code login.

## License

[MIT](./LICENSE)
