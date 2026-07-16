import assert from "node:assert/strict";
import test from "node:test";
import { Worker } from "node:worker_threads";

async function isolatedRun(payload, timeoutMs) {
  const worker = new Worker(new URL("../fixtures/catastrophic-worker.mjs", import.meta.url));
  return new Promise((resolve, reject) => {
    const timer = setTimeout(async () => { await worker.terminate(); resolve({ timeout: true }); }, timeoutMs);
    worker.once("message", async (value) => { clearTimeout(timer); await worker.terminate(); resolve({ timeout: false, value }); });
    worker.once("error", async (error) => { clearTimeout(timer); await worker.terminate(); reject(error); });
    worker.postMessage(payload);
  });
}

test("a catastrophic RegExp is terminated and a fresh worker recovers", { timeout: 5_000 }, async () => {
  const catastrophic = await isolatedRun({ pattern: "(a+)+$", flags: "", input: `${"a".repeat(40_000)}!` }, 100);
  assert.deepEqual(catastrophic, { timeout: true });
  // The full suite starts many workers in parallel. Give the recovery assertion
  // enough time for worker startup while keeping the catastrophic case strict.
  const recovered = await isolatedRun({ pattern: "佐助", flags: "g", input: "佐助" }, 2_000);
  assert.equal(recovered.timeout, false); assert.equal(recovered.value.matched, true);
});
