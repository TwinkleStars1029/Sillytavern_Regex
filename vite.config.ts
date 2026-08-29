import vinext from "vinext";
import { defineConfig } from "vite";

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === "seatbelt";
const githubPagesBase =
  process.env.GITHUB_PAGES === "true"
    ? `${process.env.NEXT_PUBLIC_BASE_PATH ?? "/SillytavernRegex"}/`
    : "/";

export default defineConfig({
  base: githubPagesBase,
  server: isCodexSeatbeltSandbox
    ? { watch: { useFsEvents: false, usePolling: true } }
    : undefined,
  plugins: [vinext()],
});
