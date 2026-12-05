# Skill packs

A skill pack, with a router inside, is one visible skill per area plus the skills it hides. Every visible skill puts its description in the agent's context every session. In one area like UI, SEO, or a landing page, many skills answer to the same words and compete. Past a listing budget, the harness truncates or drops descriptions. A pack shows the agent one description per area.

## The rules

1. **One visible skill per area.** Name the router after the work people type, such as `landing-page`, `ui`, or `seo`, instead of `using-x` or `ask-x`. Put the area's triggers in its description, because the agent never sees the children's descriptions and the words in the description are what make it fire.
2. **Reach children by file path.** Only the router triggers. Keep steps you write yourself as plain files beside it, such as a `steps/` folder, because plain files need no flags and work in any harness. Keep adopted skills as sibling skill folders hidden on every harness you use, because their original shape lets you compare them with upstream.
3. **Decide from evidence before guessing.** A workflow pack checks a "step / file / done when" table against files on disk, so the first unfinished step sets the phase. A rule pack routes by phase of the work, then by material such as type, color, motion, and so on, and keeps an overlaps table for pairs the agent confuses. That way, every run walks the same path.
4. **Let the request pick, and let state fill in the rest.** "Make it work on phones" runs the responsive step even when an earlier step is unfinished, while "continue" runs the current phase. Run one child, or two in sequence at most, then stop. Loading four rule sets at once spreads attention so thin that the agent applies none of them properly.
5. **Run a child by reading its file.** The router reads `../<child>/SKILL.md` and follows it, and paths inside a child resolve from the child's folder. When a child says "run skill X", read X's file instead, because the skill tool cannot call a hidden skill while a file read always works.
6. **Adopt skills into your repo.** Keep children on disk, cut to what you use, instead of fetching them at runtime. Give each adopted skill a `SOURCE.md` with its upstream URL, the pinned commit, and your local changes, because you can only read, cut, pin, and test what is on disk.
7. **Pass the router test before you keep the pack.** One missed trigger hides the whole area with no warning, so run the router test below first.

## The model: `landing-page`

Its frontmatter carries the only description the agent sees for the whole area:

```yaml
---
name: landing-page
description: Use when working on a landing page or another page of a site with the landing page course, from product setup to measuring the live page.
---
```

Three rows from its phase table, which has 14 steps plus setup:

```md
| # | Step | Folder | Done when |
|---|---|---|---|
| 1 | offer | `lp-offer` | `## Goal` in `brief.md` is filled in (no "Filled in by lp-offer") |
| 2 | research | `lp-research` | `research/icp.md` exists |
| 7 | copy | `lp-prototype` | `pages/<name>/prototype.md` exists without **Status: draft** |
```

Two sentences from the router body set the handoff:

- "The request picks the step; the phase only fills in what the request leaves open."
- "Then read `../<folder>/SKILL.md` from this skill's folder and follow it in this conversation, from its first step."

Three flags hide each of its 26 `lp-*` children:

```yaml
# lp-seo/SKILL.md frontmatter
disable-model-invocation: true
user-invocable: false

# lp-seo/agents/openai.yaml
policy:
  allow_implicit_invocation: false
```

This pack works because the router is the only door and checks its table against files on disk instead of trusting memory. It stops when the step stops, so you read and correct each step before starting the next.

## Before and after: the UI skills

Before, 20 `emil-*` UI skills, such as typography, color, surfaces, animations, forms, ui-polish, and ui-review, each kept a visible description and competed with each other. Their router, `ask-emil`, already routed well: it answers "with one or two skills, not five", routes by phase then by material, and has an Overlaps table and a Stacking section. But it set `disable-model-invocation: true`, so it only ran when someone typed it. That is the inverse of a pack.

After, one visible `ui` router replaces `ask-emil` and keeps its routing body. Its frontmatter is the only UI description in the listing:

```yaml
---
name: ui
description: "Use for any user interface work: building, styling, polishing, reviewing or prototyping a screen, component, form, input, landing page, typography, color palette (OKLCH, contrast, dark mode), surface (shadow, border, radius), motion (easing, animation), accessibility, mobile feel or UI performance; React component APIs and design systems; options or variations of a UI to compare; or a UI that looks generic or AI-generated."
---
```

The other changes:

- 19 `emil-*` skills take the three hiding flags above. They stay on disk as sibling folders.
- Every `/emil-x` in the router, and every mention of one skill inside another, became a link to `../emil-x/SKILL.md`.
- Five `emil-*` skills are not UI work (product thinking, cleaning agent-written code, borrowing someone's writing, and two tool builders), so they stay outside the pack. The router names them in one short section so the agent knows they exist and does not read them from there.
- Two rows from the Overlaps table, unchanged:

```md
| If you're torn between | Ask | Then |
| --- | --- | --- |
| `emil-ui-polish` / `emil-ui-review` | Do you want it fixed, or told what's wrong? | Fixed → polish. Told → review. |
| `emil-animations` / `emil-performance` | Does it look wrong, or does it drop frames? | Looks wrong → animations. Drops frames → performance. |
```

The pack lives in a private repository because it adopts someone else's skills, so only these excerpts are public. It does not have a `SOURCE.md` per child yet, so rule 6 is still open for it.

### What the router test measured

We ran the test in Claude Code 2.1.336 (Sonnet, with only the Skill and Read tools, in an empty folder, with the real skill list of about 100 skills). The ten prompts are ones we wrote for the area, one per child; the three that should not fire it ask for a SQL migration, an explanation of `git rebase --onto`, and a TypeScript error.

| Run | Right child first | False fires |
| --- | --- | --- |
| Flat list, 17 visible `emil-*` descriptions | 10 of 10 | 0 of 3 |
| Pack, router description of one line | 5 of 10 | 0 of 3 |
| Pack, description with the children's trigger words | 8 of 10 | 0 of 3 |
| Pack, router also lists the two children it had left out | 9 of 10, twice | 0 of 3 |

What the misses taught:

- **A short description loses the area.** With one line, the router did not fire at all on a palette, a component API, and a form prompt, and the agent answered without any skill. Copying the children's trigger words into the router's description fixed it. Rule 1 is about this.
- **A router has to list every child.** The inherited router predated two skills (unslop-design and design-system-docs), so "make this look less AI-generated" went to the wrong children until we added them.
- **A hidden child stops winning against its neighbours.** The one remaining miss is "show me three options side by side": a separate canvas-prototyping skill that is still visible beat the router, where before `emil-prototype` won. Two doors that answer to the same words are a choice you have to make, not something the pack solves.
- **One run is not a measurement.** The same prompt passed in one run and failed in the next, so repeat the run before you read a number.

The listing check passed: after the change no child's description appears in the session log's skill listing, only `ui` and the one `emil-*` skill that stays outside the pack. The 19 children's descriptions total 2,944 characters, and the router's is 426.

## The anti-pattern: a router with nothing under it

A router is a single visible skill too, so being single is not the problem. Owning nothing is.

Our `ui-cli` skill is one visible skill with nothing under it. On each broad UI request, it lists someone else's catalog with a CLI, picks four to six skills, downloads only their main files, and applies them all at once. There is no fixed set to read, cut, pin, or test. Links to sibling files break, and the same request can follow different rules on different days.

A catalog like that is still a good place to shop for skills to adopt under rule 6. If it stays next to a pack, it is a second door: in Codex it fired next to `ui` on both UI prompts we tried.

## When not to make a pack

- Keep cross-cutting skills with their own trigger word flat, such as a skill that asks the human for a 2FA code or one that gates posting on other people's repositories.
- Build a pack when about five or more skills answer to the same words, or when a job has ordered steps.
- Stop at one level, with no router of routers.

## Hiding a skill, per harness

The open Agent Skills spec at agentskills.io has no field for this, so each harness has its own flag. Set all of them: each harness ignores the ones it does not know.

| Harness | In the hidden skill | Effect | How we know |
| --- | --- | --- | --- |
| Claude Code | `disable-model-invocation: true` | Description leaves the context; the model cannot invoke it through the Skill tool. A Read by path still works. | Measured: the hidden descriptions are absent from the session log's skill listing, and the router read the children by path. |
| Claude Code | `user-invocable: false` | Also gone from the `/` menu. | Documented. |
| Codex | `agents/openai.yaml` with `policy: allow_implicit_invocation: false` | Absent from the prompt, name and description; `$name` typed by a person still runs it. | Measured on Codex CLI 0.173.0: a unique token in a hidden skill's description never reached the prompt, while a visible skill's token did. |
| Codex | `disable-model-invocation: true` | No effect: Codex ignores it. | Measured: a skill with only this flag stayed in the Codex listing. |
| Grok | `disable-model-invocation: true`, `user-invocable: false` | Documented as: the model cannot invoke it, and it leaves the slash menu. | `grok inspect` reports the skills as not user-invocable and the command list leaves them out. We could not run a model turn, so the model side is documented, not measured. |
| Antigravity | `disable-model-invocation: true` | Its skills doc lists only `name` and `description`, but its own bundled skills set this flag. | Untested: we could not run it. Treat the hiding as unconfirmed. |
| Any harness | Plain file, not a skill folder | Never listed anywhere. | By construction. |

Read the [Claude Code](https://code.claude.com/docs/en/skills) and [Codex](https://learn.chatgpt.com/docs/build-skills) docs.

## The risk and the router test

One description now carries the whole area. When it does not fire, every skill under it is unreachable and nothing tells you. We know of no published measurement showing that a router picks better than a flat list of 10 to 25 skills. The context saving is real, and the test checks the accuracy. The router's description also grows as it takes over the children's triggers, so measure the saving instead of assuming it.

The router test:

- Take ten real past prompts for the area and three that should not fire it.
- Run those prompts on the flat list first so you have a before number.
- Put a unique token in one hidden child's description, then run each prompt against the pack in a fresh session on every harness you use, with your real skill list.
- Record the first child file the agent reads and search the session log for the token.
- Repeat the run once, because a single run can flip a prompt.
- Pass: at least 9 of 10 reach the right child, 0 of 3 false fires, and no child name, description, or token appears in the listing.

To run it headless in Claude Code, `claude -p` with `--output-format stream-json --verbose` and `--tools "Skill,Read"` prints each tool call. The session log is under `~/.claude/projects/`. In Codex, `codex exec --json` prints each command, and the log is under `~/.codex/sessions/`.

## Credits

The term "pack router" comes from [skill-pack-manager](https://github.com/YogevBokobza/skill-pack-manager), and [skill-router](https://github.com/chrishan17/skill-router) groups skills the same way.

To write a skill and its description, read [Anthropic's skill authoring best practices](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices).
