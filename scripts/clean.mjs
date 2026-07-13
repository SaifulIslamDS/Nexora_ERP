import { rm } from "node:fs/promises";
import { resolve } from "node:path";

const targets = [
  ".turbo",
  "coverage",
  "apps/api/.turbo",
  "apps/web/.turbo",
  "apps/web/tsconfig.tsbuildinfo",
  "packages/contracts/.turbo",
  "packages/database/.turbo",
  "packages/domain/.turbo",
  "packages/ui/.turbo",
];

await Promise.all(
  targets.map(async (target) => {
    await rm(resolve(process.cwd(), target), { force: true, recursive: true });
  }),
);

console.log("Cleaned root and workspace build artifacts.");
