// Trigger eval: does Claude Code load the skill on its own for each prompt?
// Each prompt runs headless in an empty project whose only custom skill is this one,
// with no user settings, MCP servers or user skills. A hit is a Skill tool call for
// the skill within the first turns. Usage: node eval/run.mjs [--model sonnet] [--runs 1]
import { spawn } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";

const { values } = parseArgs({
  options: {
    model: { type: "string", default: "sonnet" },
    runs: { type: "string", default: "1" },
    jobs: { type: "string", default: "3" },
  },
});
const root = new URL("..", import.meta.url).pathname;
const { skill, trigger, skip } = JSON.parse(readFileSync(join(root, "eval/prompts.json"), "utf8"));
const cases = Array.from({ length: Number(values.runs) }, () => [
  ...trigger.map((prompt) => ({ prompt, expected: true })),
  ...skip.map((prompt) => ({ prompt, expected: false })),
]).flat();

function run(prompt) {
  const dir = mkdtempSync(join(tmpdir(), "wwa-trigger-"));
  mkdirSync(join(dir, ".claude/skills"), { recursive: true });
  cpSync(join(root, "skills", skill), join(dir, ".claude/skills", skill), { recursive: true });
  const args = [
    "-p", prompt,
    "--model", values.model,
    "--output-format", "stream-json", "--verbose",
    "--setting-sources", "project",
    "--strict-mcp-config",
    "--no-session-persistence",
    "--max-turns", "3",
  ];
  return new Promise((resolve) => {
    // Bash, Edit and Write calls are denied in print mode without allow rules, so nothing runs.
    const child = spawn("claude", args, { cwd: dir, stdio: ["ignore", "pipe", "ignore"] });
    const skills = [];
    let buffer = "";
    const stalled = setTimeout(() => child.kill(), 240_000);
    child.stdout.on("data", (chunk) => {
      buffer += chunk;
      const lines = buffer.split("\n");
      buffer = lines.pop();
      for (const line of lines) {
        if (!line.trim()) continue;
        const event = JSON.parse(line);
        for (const part of event.type === "assistant" ? event.message.content : [])
          if (part.type === "tool_use" && part.name === "Skill") skills.push(part.input.skill);
        if (skills.includes(skill)) child.kill();
      }
    });
    child.on("close", () => {
      clearTimeout(stalled);
      rmSync(dir, { recursive: true, force: true });
      resolve(skills);
    });
  });
}

const results = [];
const queue = [...cases];
await Promise.all(
  Array.from({ length: Number(values.jobs) }, async () => {
    for (let item = queue.shift(); item; item = queue.shift()) {
      const skills = await run(item.prompt);
      const hit = skills.includes(skill);
      results.push({ ...item, hit, skills });
      console.log(`${hit === item.expected ? "pass" : "FAIL"}  ${item.expected ? "trigger" : "skip   "}  ${item.prompt.split("\n")[0]}${skills.length ? `  [${skills.join(", ")}]` : ""}`);
    }
  }),
);

const rate = (expected) => {
  const group = results.filter((r) => r.expected === expected);
  return `${group.filter((r) => r.hit === expected).length}/${group.length}`;
};
console.log(`\n${values.model}: triggered on ${rate(true)} should-trigger prompts, stayed out of ${rate(false)} should-not prompts`);
process.exitCode = results.every((r) => r.hit === r.expected) ? 0 : 1;
