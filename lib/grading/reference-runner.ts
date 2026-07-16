import { executeRegex } from "../regex/execute.ts";
import type { RegexRunner } from "./types.ts";
export const trustedReferenceRunner: RegexRunner = async (request) => executeRegex(request);
