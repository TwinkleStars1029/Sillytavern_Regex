import assert from "node:assert/strict";
import test from "node:test";
import { RegexWorkerClient, type WorkerLike } from "../../lib/regex/worker-client.ts";
import type { WorkerResponse } from "../../lib/regex/types.ts";

class FakeWorker implements WorkerLike {
  terminated = false; messages = new Set<(event: MessageEvent<WorkerResponse>) => void>(); errors = new Set<(event: ErrorEvent) => void>();
  private readonly respond: boolean;
  constructor(respond: boolean) { this.respond = respond; }
  postMessage(message: unknown) { if (!this.respond) return; const request = message as { id: string }; queueMicrotask(() => { const event = { data: { id: request.id, result: { ok: true, pattern: "a", flags: "", matches: [], replacement: "", durationMs: 0, truncated: false, warnings: [] } } } as unknown as MessageEvent<WorkerResponse>; this.messages.forEach((listener) => listener(event)); }); }
  terminate() { this.terminated = true; }
  addEventListener(type: "message" | "error", listener: ((event: MessageEvent<WorkerResponse>) => void) | ((event: ErrorEvent) => void)) { if (type === "message") this.messages.add(listener as (event: MessageEvent<WorkerResponse>) => void); else this.errors.add(listener as (event: ErrorEvent) => void); }
  removeEventListener(type: "message" | "error", listener: ((event: MessageEvent<WorkerResponse>) => void) | ((event: ErrorEvent) => void)) { if (type === "message") this.messages.delete(listener as (event: MessageEvent<WorkerResponse>) => void); else this.errors.delete(listener as (event: ErrorEvent) => void); }
}

test("times out, terminates, rebuilds and accepts the next request", async () => {
  const workers: FakeWorker[] = [];
  const client = new RegexWorkerClient(() => { const worker = new FakeWorker(workers.length > 0); workers.push(worker); return worker; }, 15);
  const timedOut = await client.execute({ pattern: "(a+)+$", flags: "", input: "a".repeat(100), replacement: "" });
  assert.equal(timedOut.ok, false); if (!timedOut.ok) assert.equal(timedOut.error.code, "TIMEOUT"); assert.equal(workers[0].terminated, true); assert.equal(workers.length, 2);
  const recovered = await client.execute({ pattern: "a", flags: "", input: "a", replacement: "" }); assert.equal(recovered.ok, true);
  client.dispose(); assert.equal(workers[1].terminated, true);
});
