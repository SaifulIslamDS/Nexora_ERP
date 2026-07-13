import { rm } from "node:fs/promises";
import { resolve } from "node:path";

const targets = process.argv.slice(2);
if (targets.length === 0) {
  throw new Error("Provide at least one path to remove.");
}

await Promise.all(
  targets.map((target) => rm(resolve(process.cwd(), target), { force: true, recursive: true })),
);
