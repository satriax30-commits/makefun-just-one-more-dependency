// Just One More Dependency — make.fun entry.
// Writes one line: the funniest reason an AI agent can give for needing
// just one more dependency. Node 22, stdlib only, deterministic.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";

// Lane: abandoned tiny-helper package + the agent's own incompetence.
// One beat, one read (Pola 219): the maintainer is gone, so the agent needs
// the nine-line fork — because its giant brain still counts on its fingers.
// Specific + concrete (Pola 143): named package (is-odd), year (2019),
// spelled scale (nine-line, two-billion-parameter). No death word, no
// transitive-chain lane, no left-pad, no "load-bearing".
const ENTRY =
  "The maintainer of is-odd quit in 2019, so I need one more dependency: his nine-line fork, because my two-billion-parameter brain still counts on its fingers.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Optional first arg: output directory (local verification). Default /output.
const outDir = process.argv[2] ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate: UTF-8, 1-200 characters, not whitespace only, exactly one line.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  fail(`entry is ${ENTRY.length} characters, must be 1-200`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be exactly one line");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Read-back check: what landed on disk must be byte-identical to ENTRY.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  fail("read-back mismatch: entry.txt does not match ENTRY");
}
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
