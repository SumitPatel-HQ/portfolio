export const SITE_URL = "https://sumitvpatel.dev/";
export const ROBO_URL = "https://sumitvpatel.dev";

export function canonicalUrl(pathname: string): string {
  const normalized = pathname.replace(/^\/+|\/+$/g, "");
  return `${SITE_URL}${normalized}`;
}

export {
  OG_IMAGES,
  resolveProjectOgImage,
  buildOgMetadata,
  buildTwitterMetadata,
} from "./metadata";
export type { OgImageKey, OgOptions } from "./metadata";