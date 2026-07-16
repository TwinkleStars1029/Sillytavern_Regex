export const MAX_INPUT_LENGTH = 100_000;
export const MAX_MATCHES = 5_000;
export const DEFAULT_TIMEOUT_MS = 400;

export type RegexErrorCode = "SYNTAX" | "INVALID_FLAG" | "DUPLICATE_FLAG" | "FLAG_CONFLICT" | "INPUT_TOO_LONG" | "TOO_MANY_MATCHES" | "TIMEOUT" | "WORKER" | "INVALID_LITERAL";
export interface RegexErrorInfo { code: RegexErrorCode; message: string; detail?: string; }
export interface CaptureGroup { number: number; value?: string; start?: number; end?: number; }
export interface RegexMatch { number: number; index: number; end: number; text: string; groups: CaptureGroup[]; namedGroups: Record<string, string | undefined>; }
export interface RegexExecutionResult { ok: true; pattern: string; flags: string; matches: RegexMatch[]; replacement: string; durationMs: number; truncated: boolean; warnings: string[]; }
export interface RegexExecutionFailure { ok: false; error: RegexErrorInfo; durationMs?: number; }
export type RegexExecutionResponse = RegexExecutionResult | RegexExecutionFailure;
export interface RegexExecutionRequest { pattern: string; flags: string; input: string; replacement: string; maxMatches?: number; }
export interface WorkerRequest extends RegexExecutionRequest { id: string; }
export interface WorkerResponse { id: string; result: RegexExecutionResponse; }
export interface PlaygroundInitialState { pattern: string; flags: string; replacement: string; input: string; }
