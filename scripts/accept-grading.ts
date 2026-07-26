import { spawnSync } from "node:child_process";

const npmCli = process.env.npm_execpath;
const npm = npmCli ? process.execPath : process.platform === "win32" ? "npm.cmd" : "npm";
const tasks = [
  "validate:exercises",
  "test:grading",
  "typecheck",
  "lint",
  "audit:a11y",
  "build",
  "test:e2e",
];

for (const task of tasks) {
  console.log(`\n[grading acceptance] npm run ${task}`);
  const args = npmCli ? [npmCli, "run", task] : ["run", task];
  const result = spawnSync(npm, args, { stdio: "inherit", shell: false });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    console.error(`\nGrading acceptance failed at: ${task}`);
    process.exit(result.status ?? 1);
  }
}

console.log("\nGrading acceptance passed.");
