/**
 * person.ts
 *
 * Builds the Person schema — the primary entity of the global knowledge graph.
 *
 * Data sources:
 *   - src/data/aboutmyself.data.ts — name, image, jobTitle, tagLine, Skills
 *   - src/data/socialLinks.ts      — sameAs URLs (entries with rel === "me")
 *
 * Contact descriptions share @ids with top-level graph nodes.
 * Home location and resume use @id references.
 *
 * Relationship map:
 *   affiliation  → ENTITY_IDS.EDUCATION_VCET
 *   contactPoint → ENTITY_IDS.CONTACTPOINT_EMAIL
 *   homeLocation → ENTITY_IDS.PLACE_VIRAR
 *   subjectOf    → ENTITY_IDS.RESUME
 */

import { AboutMe, currentEducationSummary } from "@/data/aboutmyself.data";
import { socials } from "@/data/socialLinks";
import { ENTITY_IDS } from "./entityIds";
import { absoluteUrl, idRef, resolveImageKitUrl } from "./helpers";
import { buildContactPointSchemas } from "./contact";
import type { PersonSchema } from "./types";

/**
 * Builds the PersonSchema for Sumit Patel.
 *
 * - sameAs: only social entries with rel === "me" are included, as they
 *   represent verified identity bridges per the AEO audit recommendations.
 * - affiliation references the college for the current studies.
 * - contactPoint uses the same built schemas that appear as graph nodes.
 * - homeLocation and subjectOf use pure @id references (IdRef).
 */
export function buildPersonSchema(): PersonSchema {
  const [education] = AboutMe.EducationDetail;
  const sameAs = socials
    .filter((s) => s.rel === "me" && s.href !== "null")
    .map((s) => s.href);

  return {
    "@type": "Person",
    "@id": ENTITY_IDS.PERSON,
    name: AboutMe.Name,
    url: absoluteUrl("/"),
    image: resolveImageKitUrl(AboutMe.image),
    description: `${AboutMe.tagLine} ${currentEducationSummary} at ${education.college}.`,
    jobTitle: AboutMe.jobTitle,
    sameAs,
    knowsAbout: AboutMe.Skills,
    affiliation: idRef(ENTITY_IDS.EDUCATION_VCET),
    contactPoint: buildContactPointSchemas(),
    homeLocation: idRef(ENTITY_IDS.PLACE_VIRAR),
    subjectOf: idRef(ENTITY_IDS.RESUME),
  };
}

