import { parentPort } from "node:worker_threads";
parentPort.on("message", ({ pattern, flags, input }) => { const matched = new RegExp(pattern, flags).test(input); parentPort.postMessage({ matched }); });
