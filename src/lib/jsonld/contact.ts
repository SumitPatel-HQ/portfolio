/**
 * contact.ts
 *
 * Builds ContactPoint schema objects for the global entity graph.
 *
 * Data source: src/data/socialLinks.ts
 * Consumed by: buildGlobalGraph() (Person.contactPoint references its @id)
 *
 * Rules:
 * - No hardcoded personal data. All values come from socialLinks.ts.
 * - The email is stripped of its "mailto:" prefix before use.
 */

import { socials } from "@/data/socialLinks";
import { ENTITY_IDS } from "./entityIds";
import type { ContactPointSchema } from "./types";

/**
 * Builds a ContactPointSchema for the email address.
 * Reads from the "Email" entry in socialLinks.ts.
 */
function buildEmailContactPoint(): ContactPointSchema {
  const entry = socials.find((s) => s.label === "Email");
  // Strip "mailto:" prefix to get the bare email address
  const email = entry ? entry.href.replace(/^mailto:/i, "") : "";

  return {
    "@type": "ContactPoint",
    "@id": ENTITY_IDS.CONTACTPOINT_EMAIL,
    email,
    availableLanguage: "en",
  };
}

/**
 * Returns the ContactPoint schemas for the global entity graph.
 * Person.contactPoint references the email node by @id.
 * Phone is intentionally omitted (its socialLinks entry is commented out to
 * avoid spam calls).
 */
export function buildContactPointSchemas(): ContactPointSchema[] {
  return [buildEmailContactPoint()];
}
