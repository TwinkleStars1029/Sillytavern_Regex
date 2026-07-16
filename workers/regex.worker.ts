/// <reference lib="webworker" />
import { executeRegex } from "@/lib/regex/execute";
import type { WorkerRequest, WorkerResponse } from "@/lib/regex/types";

const scope = self as DedicatedWorkerGlobalScope;
scope.addEventListener("message", (event: MessageEvent<WorkerRequest>) => {
  const { id, ...request } = event.data;
  let result;
  try { result = executeRegex(request); }
  catch { result = { ok: false as const, error: { code: "WORKER" as const, message: "Regex 執行失敗，請調整規則後再試。" } }; }
  scope.postMessage({ id, result } satisfies WorkerResponse);
});
