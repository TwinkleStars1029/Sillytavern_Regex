import { resourceItems } from "../content/resources/index.ts";

const officialUrls = [
  "https://docs.sillytavern.app/extensions/regex/",
  "https://docs.sillytavern.app/usage/prompts/reasoning/",
  "https://docs.sillytavern.app/usage/st-script/",
];

const errors: string[] = [];
const warnings: string[] = [];

await Promise.all(officialUrls.map(async (url) => {
  try {
    const response = await request(url);
    if (!response.ok) errors.push(`${url} -> ${response.status}`);
  } catch (error) {
    errors.push(`${url} -> ${errorMessage(error)}`);
  }
}));

await Promise.all(resourceItems.map(async ({ title, url }) => {
  try {
    const response = await request(url);
    if (response.status === 404 || response.status === 410) errors.push(`${title}: ${url} -> ${response.status}`);
    else if (!response.ok) warnings.push(`${title}: ${url} -> ${response.status}`);
  } catch (error) {
    warnings.push(`${title}: ${url} -> ${errorMessage(error)}`);
  }
}));

if (warnings.length) console.warn(`Third-party link warnings:\n- ${warnings.join("\n- ")}`);
if (errors.length) {
  console.error(`External link check failed:\n- ${errors.join("\n- ")}`);
  process.exitCode = 1;
} else {
  console.log(`External link check passed: ${officialUrls.length} official URLs and ${resourceItems.length} recommended resource URLs have no confirmed 404/410 response.`);
}

function request(url: string) {
  return fetch(url, {
    method: "GET",
    redirect: "follow",
    signal: AbortSignal.timeout(15_000),
    headers: { "user-agent": "regex-tutorial-link-check/1.0" },
  });
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}
