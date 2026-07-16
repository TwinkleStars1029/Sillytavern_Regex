export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(href: string): string {
  if (!href.startsWith("/") || !BASE_PATH || href.startsWith(`${BASE_PATH}/`) || href === BASE_PATH) {
    return href;
  }
  return `${BASE_PATH}${href}`;
}
