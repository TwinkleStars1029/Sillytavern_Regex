import { DEFAULT_TIMEOUT_MS, type RegexExecutionRequest, type RegexExecutionResponse, type WorkerResponse } from "./types.ts";

export interface WorkerLike {
  postMessage(message: unknown): void;
  terminate(): void;
  addEventListener(type: "message", listener: (event: MessageEvent<WorkerResponse>) => void): void;
  addEventListener(type: "error", listener: (event: ErrorEvent) => void): void;
  removeEventListener(type: "message", listener: (event: MessageEvent<WorkerResponse>) => void): void;
  removeEventListener(type: "error", listener: (event: ErrorEvent) => void): void;
}

export class RegexWorkerClient {
  private worker: WorkerLike;
  private readonly factory: () => WorkerLike;
  private readonly timeoutMs: number;
  constructor(factory: () => WorkerLike, timeoutMs = DEFAULT_TIMEOUT_MS) { this.factory = factory; this.timeoutMs = timeoutMs; this.worker = factory(); }

  execute(request: RegexExecutionRequest): Promise<RegexExecutionResponse> {
    const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
    return new Promise((resolve) => {
      let settled = false;
      const cleanup = () => { this.worker.removeEventListener("message", onMessage); this.worker.removeEventListener("error", onError); clearTimeout(timer); };
      const finish = (result: RegexExecutionResponse) => { if (settled) return; settled = true; cleanup(); resolve(result); };
      const onMessage = (event: MessageEvent<WorkerResponse>) => { if (event.data.id === id) finish(event.data.result); };
      const onError = () => { finish({ ok: false, error: { code: "WORKER", message: "Regex Worker 發生錯誤，已自動重新建立。" } }); this.rebuild(); };
      const timer = setTimeout(() => { finish({ ok: false, error: { code: "TIMEOUT", message: `Regex 執行超過 ${this.timeoutMs}ms，已停止並重建安全環境。` } }); this.rebuild(); }, this.timeoutMs);
      this.worker.addEventListener("message", onMessage); this.worker.addEventListener("error", onError);
      try { this.worker.postMessage({ ...request, id }); }
      catch { finish({ ok: false, error: { code: "WORKER", message: "無法送出 Regex 工作，已重新建立執行環境。" } }); this.rebuild(); }
    });
  }

  private rebuild() { this.worker.terminate(); this.worker = this.factory(); }
  dispose() { this.worker.terminate(); }
}
