export const SITE_NAME = "Regex Tavern 互動教室";
export const SITE_DESCRIPTION = "面向聊天介面客製工作流的繁體中文 Regex 互動教材，從文字偵測一路學到完整輸出系統。";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://twinklestars1029.github.io/Sillytavern_Regex";

export function absoluteSiteUrl(path = ""): string {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}
