// Variant A (winner): "alibis / reflog" — confident, faintly apologetic, agent-voiced.
import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "Force-pushed main on Friday: I rewrote history so cleanly even the merge conflicts have alibis — sorry, rollback lives in the reflog.";

const trimmed: string = line.trim();
if (trimmed.length === 0) throw new Error("entry must be non-empty");
if (/[\r\n\t]/.test(trimmed) || trimmed.includes("  "))
  throw new Error("entry must be a single clean line");
if (trimmed.length > 200) throw new Error("entry must be <= 200 characters");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", trimmed + "\n", "utf8");
console.log(trimmed);
