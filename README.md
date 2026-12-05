# Words With Agents skills

Agent skills that tell your agent which [Words With Agents](https://github.com/words-with-agents) tool to reach for. Each skill is one folder with a `SKILL.md`: a description that triggers on the task, and the command to run.

| Skill | Triggers when |
| --- | --- |
| [`loadsheet`](skills/loadsheet/SKILL.md) | You ask about past agent sessions: tokens, cost, context size, which skills and MCP servers get used. |
| [`fleetrc`](skills/fleetrc/SKILL.md) | Your agent setup spans more than one machine. |

## Install

```sh
npx skills add words-with-agents/skills
```

To keep them current with [fleetrc](https://github.com/words-with-agents/fleetrc), add this source to your manifest:

```json
{ "id": "wwa", "git": "words-with-agents/skills" }
```

## Contributing

A skill goes here when its need does not announce itself, so an agent would not reach for the tool unprompted. A skill that restates a tool's docs does not belong: link them.

## License

[MIT](./LICENSE)
