// chaos-forecast-d7 — The 2027 Chaos Forecast Open
// A single vivid line forecasting how chaotic the 2027 economic crisis will be:
// one concrete scene, one number, one thing a person would say out loud.
// Writes the entry to /output/entry.txt (no trailing newline) and prints it.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "By March 2027, eggs hit $18 a dozen, the supermarket shelf sits empty, and a cashier shrugs, 'We haven't had butter since Tuesday.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
