/**
 * website.ts
 *
 * Builds the WebSite schema for the global entity graph.
 *
 * Data sources:
 *   - src/data/aboutmyself.data.ts — AboutMe.Name, AboutMe.tagLine
 *   - src/lib/seo/index.ts         — absoluteUrl() for canonical URL
 *
 * The WebSite entity is emitted as a standalone node in buildGlobalGraph().
 * No SearchAction is included — the portfolio does not have search functionality.
 *
 * Design notes:
 *   - `name` comes from AboutMe.Name (data layer).
 *   - `description` comes from AboutMe.tagLine — reused as the site-level
 *     description to keep the data layer as the single source of truth.
 *   - `author` and `publisher` are @id cross-references to Person.
 *   - `inLanguage` is the BCP 47 locale tag; "en" is the site's language.
 */

import { AboutMe } from "@/data/aboutmyself.data";
import { ENTITY_IDS } from "./entityIds";
import { absoluteUrl, idRef } from "./helpers";
import type { WebSiteSchema } from "./types";

/**
 * Builds the WebSiteSchema for sumitvpatel.dev.
 * author and publisher are @id cross-references — not inline copies.
 */
export function buildWebsiteSchema(): WebSiteSchema {
  return {
    "@type": "WebSite",
    "@id": ENTITY_IDS.WEBSITE,
    name: AboutMe.Name,
    url: absoluteUrl("/"),
    description: AboutMe.tagLine,
    inLanguage: "en",
    author: idRef(ENTITY_IDS.PERSON),
    publisher: idRef(ENTITY_IDS.PERSON),
  };
}
