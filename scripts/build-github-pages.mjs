import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const command = process.execPath;
const args = [fileURLToPath(new URL("../node_modules/vinext/dist/cli.js", import.meta.url)), "build"];

const child = spawn(command, args, {
  stdio: "inherit",
  env: {
    ...process.env,
    GITHUB_PAGES: "true",
    NEXT_PUBLIC_BASE_PATH: "/Sillytavern_Regex",
    NEXT_PUBLIC_SITE_URL: "https://twinklestars1029.github.io/Sillytavern_Regex",
  },
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});
