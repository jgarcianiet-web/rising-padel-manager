import { readFile } from "node:fs/promises";
import { Script } from "node:vm";

const html = await readFile(new URL("../src/index.html", import.meta.url), "utf8");
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)]
  .map((match) => match[1])
  .filter((source) => source.trim());

for (const source of scripts) new Script(source);
await import("../src/game/PhaseOneSystems.js");
await import("../src/game/MatchTactics.js");
console.log(`Source check passed (${scripts.length} inline script).`);
