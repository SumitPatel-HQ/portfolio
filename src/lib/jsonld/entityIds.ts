/**
 * entityIds.ts
 *
 * Single source of truth for all JSON-LD entity @id values.
 *
 * Rules:
 * - All values are permanent. Do NOT change after first deployment.
 *   Changing an @id breaks cross-page knowledge graph connections.
 * - No schema builder hardcodes any @id string. Always import from here.
 * - Project slugs are always lowercase (mirrors the lowercase redirect in
 *   src/app/projects/[name]/page.tsx).
 */

export const ENTITY_IDS = {
  // ── Primary Entities ─────────────────────────────────────────────────
  PERSON:  "https://sumitvpatel.dev/#person",
  WEBSITE: "https://sumitvpatel.dev/#website",

  // ── Reserved Page Entities (not emitted by the global graph) ───────────
  WEBPAGE_HOME:        "https://sumitvpatel.dev/#webpage-home",
  WEBPAGE_ABOUT:       "https://sumitvpatel.dev/about#webpage",
  COLLECTION_PROJECTS: "https://sumitvpatel.dev/projects#collection",
  ITEMLIST_PROJECTS:   "https://sumitvpatel.dev/projects#itemlist",
  WEBPAGE_CONTACT:     "https://sumitvpatel.dev/contact#webpage",

  // ── Education ─────────────────────────────────────────────────────────
  EDUCATION_VCET:        "https://sumitvpatel.dev/#education-vcet",
  EDUCATION_MUMBAI_UNI:  "https://sumitvpatel.dev/#education-mumbai-uni",

  // ── Contact ───────────────────────────────────────────────────────────
  CONTACTPOINT_EMAIL: "https://sumitvpatel.dev/contact/#contactpoint-email",

  // ── Location ──────────────────────────────────────────────────────────
  PLACE_VIRAR: "https://sumitvpatel.dev/#place-virar",

  // ── Documents ─────────────────────────────────────────────────────────
  RESUME: "https://sumitvpatel.dev/#resume",
} as const;

/**
 * Returns the reserved @id for a future SoftwareApplication given a project
 * name slug. The slug must be the lowercase project name (e.g. "querycraft").
 */
export function getProjectEntityId(nameSlug: string): string {
  return `https://sumitvpatel.dev/projects/${nameSlug}#software`;
}

/**
 * Returns the reserved @id for a future ItemPage given a project name slug.
 */
export function getProjectPageId(nameSlug: string): string {
  return `https://sumitvpatel.dev/projects/${nameSlug}#webpage`;
}
