import type { RegexErrorInfo } from "@/lib/regex/types";
export function RegexErrorMessage({ error }: { error: RegexErrorInfo }) { return <div className="regex-error" role="alert"><strong>{error.message}</strong>{error.detail && <code>{error.detail}</code>}</div>; }
