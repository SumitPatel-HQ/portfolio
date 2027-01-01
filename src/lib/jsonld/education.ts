/**
 * education.ts
 *
 * Builds EducationalOrganization schema objects for the global entity graph.
 *
 * Data source: src/data/aboutmyself.data.ts — EducationDetail array
 *
 * The college appears as a top-level node in buildGlobalGraph().
 * Person.affiliation references the college by its @id.
 *
 * One entity is produced:
 *   CollegeOrUniversity — VCET (the attending college)
 */

import { AboutMe } from "@/data/aboutmyself.data";
import { ENTITY_IDS } from "./entityIds";
import type { EducationalOrganizationSchema } from "./types";

/**
 * Builds the CollegeOrUniversity schema for VCET.
 * Reads college name and URL from AboutMe.EducationDetail[0].
 */
export function buildVcetSchema(): EducationalOrganizationSchema {
  const detail = AboutMe.EducationDetail[0];

  return {
    "@type": "CollegeOrUniversity",
    "@id": ENTITY_IDS.EDUCATION_VCET,
    name: detail.college,
    url: detail.collegeUrl,
    address: {
      "@type": "PostalAddress",
      addressCountry: detail.country,
    },
  };
}

/**
 * Returns the educational organization schemas for use in buildGlobalGraph().
 */
export function buildEducationSchemas(): EducationalOrganizationSchema[] {
  return [buildVcetSchema()];
}
