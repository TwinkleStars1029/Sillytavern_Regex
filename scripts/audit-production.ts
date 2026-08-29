import { readFile } from "node:fs/promises";
import lessons from "../content/lessons/index.json" with { type: "json" };
import { exampleItems } from "../content/examples/index.ts";

type WorkerLike = {
  fetch(request: Request, env: unknown, context: unknown): Promise<Response>;
};
type VinextHandler = (request: Request, context: unknown) => Promise<Response>;

const remoteOrigin = process.argv[2]?.replace(/\/$/, "");
let worker: WorkerLike | VinextHandler | undefined;

if (!remoteOrigin) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("audit", String(Date.now()));
  worker = (await import(workerUrl.href)).default as WorkerLike | VinextHandler;
}

const env = {
  ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
};
const context = { waitUntil() {}, passThroughOnException() {} };
const routes = [
  "/",
  "/learn",
  "/learn/introduction",
  "/playground",
  "/practice",
  "/cheatsheets",
  "/examples",
  "/glossary",
  "/resources",
  "/sillytavern",
  "/sillytavern/regex",
  "/sillytavern/world-info",
  "/progress",
  "/ai-assist",
  "/site-map",
  ...lessons.map((lesson) => `/learn/${lesson.slug}`),
  ...exampleItems.map((example) => `/examples/${example.slug}`),
];
const errors: string[] = [];
const titles = new Set<string>();
const canonicals = new Set<string>();

async function request(path: string) {
  const url = `${remoteOrigin ?? "https://example.test"}${path}`;
  if (remoteOrigin) {
    return fetch(url, {
      headers: { accept: "text/html" },
      redirect: "follow",
      signal: AbortSignal.timeout(15_000),
    });
  }
  const localRequest = new Request(url, { headers: { accept: "text/html" } });
  return typeof worker === "function"
    ? worker(localRequest, {})
    : worker!.fetch(localRequest, env, context);
}

for (const route of routes) {
  try {
    const response = await request(route);
    const html = await response.text();
    if (response.status !== 200) errors.push(`${route} -> ${response.status}`);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (!title) errors.push(`${route} missing title`);
    else if (titles.has(title)) errors.push(`${route} duplicate title`);
    else titles.add(title);
    if (!canonical) errors.push(`${route} missing canonical`);
    else if (canonicals.has(canonical)) errors.push(`${route} duplicate canonical`);
    else canonicals.add(canonical);
    if (!/property="og:title"/.test(html)) errors.push(`${route} missing OG title`);
    if (/TODO|FIXME|Lorem ipsum/i.test(html)) errors.push(`${route} contains marker`);
  } catch (error) {
    errors.push(`${route} request failed: ${String(error)}`);
  }
}

const missing = await request("/not-a-route");
if (missing.status !== 404) errors.push("unknown route must return 404");

if (!remoteOrigin) {
  for (const asset of [
    "public/favicon.svg",
    "public/site.webmanifest",
    "public/_headers",
  ]) {
    if (!(await readFile(asset, "utf8")).trim()) errors.push(`${asset} empty`);
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Production audit passed: ${routes.length} published routes, unique SEO, 404 and release assets${remoteOrigin ? ` at ${remoteOrigin}` : ""}.`,
  );
}
