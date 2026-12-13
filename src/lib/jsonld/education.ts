/**
 * education.ts
 *
 * Builds EducationalOrganization schema objects for the global entity graph.
 *
 * Data source: src/data/aboutmyself.data.ts — EducationDetail array
 *
 * Both institutions appear as top-level nodes in buildGlobalGraph().
 * Person.affiliation references the college by its @id.
 *
 * Two entities are produced:
 *   1. CollegeOrUniversity — VCET (the attending college)
 *   2. EducationalOrganization — University of Mumbai (the awarding body)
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
      addressCountry: detail.country,
    },
  };
}

/**
 * Builds the EducationalOrganization schema for the University of Mumbai.
 * Reads university name and URL from AboutMe.EducationDetail[0].
 */
export function buildMumbaiUniSchema(): EducationalOrganizationSchema {
  const detail = AboutMe.EducationDetail[0];

  return {
    "@type": "EducationalOrganization",
    "@id": ENTITY_IDS.EDUCATION_MUMBAI_UNI,
    name: detail.university,
    url: detail.universityUrl,
    address: {
      addressCountry: detail.country,
    },
  };
}

/**
 * Returns both educational organization schemas for use in buildGlobalGraph().
 */
export function buildEducationSchemas(): EducationalOrganizationSchema[] {
  return [buildVcetSchema(), buildMumbaiUniSchema()];
}
