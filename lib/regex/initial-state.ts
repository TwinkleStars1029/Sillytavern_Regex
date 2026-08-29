import type { PlaygroundInitialState } from "./types.ts";

export const PLAYGROUND_SESSION_KEY = "regex-playground-initial-state";
export const defaultPlaygroundState: PlaygroundInitialState = { pattern: "佐助", flags: "g", replacement: "宇智波佐助", input: "佐助看著鳴人，佐助沒有說話。" };

export function savePlaygroundInitialState(storage: Pick<Storage, "setItem">, state: PlaygroundInitialState): string {
  storage.setItem(PLAYGROUND_SESSION_KEY, JSON.stringify(state));
  return "/playground";
}

export function readPlaygroundInitialState(storage: Pick<Storage, "getItem" | "removeItem">, fallback: PlaygroundInitialState): PlaygroundInitialState {
  try {
    const raw = storage.getItem(PLAYGROUND_SESSION_KEY); if (!raw) return fallback;
    storage.removeItem(PLAYGROUND_SESSION_KEY);
    const value = JSON.parse(raw) as Partial<PlaygroundInitialState>;
    return { pattern: typeof value.pattern === "string" ? value.pattern : fallback.pattern, flags: typeof value.flags === "string" ? value.flags : fallback.flags, replacement: typeof value.replacement === "string" ? value.replacement : fallback.replacement, input: typeof value.input === "string" ? value.input : fallback.input };
  } catch { return fallback; }
}
