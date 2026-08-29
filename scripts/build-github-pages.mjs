import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const command = process.execPath;
const args = [fileURLToPath(new URL("../node_modules/vinext/dist/cli.js", import.meta.url)), "build"];
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/SillytavernRegex";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://estherairp.github.io/SillytavernRegex";

const child = spawn(command, args, {
  stdio: "inherit",
  env: {
    ...process.env,
    GITHUB_PAGES: "true",
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});
