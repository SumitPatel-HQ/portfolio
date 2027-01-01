/**
 * resume.ts
 *
 * Builds the DigitalDocument schema for the Resume entity.
 *
 * Data sources:
 *   - src/data/aboutmyself.data.ts — AboutMe.Name for the document name
 *   - src/lib/seo/registry.ts      — resume path ("SumitResume.pdf")
 *
 * The Resume is referenced by the Person entity via subjectOf.
 * It is emitted as a standalone node in buildGlobalGraph().
 *
 * Design note:
 *   - `name` is derived programmatically as `"${AboutMe.Name} – Resume"`.
 *     This avoids hardcoding a personal name while keeping the data layer
 *     as the single source of truth.
 *   - `encodingFormat` ("application/pdf") is a stable MIME-type constant.
 *   - `author` is an @id reference to the Person entity — no inline copy.
 */

import { AboutMe } from "@/data/aboutmyself.data";
import { ENTITY_IDS } from "./entityIds";
import { absoluteUrl, idRef } from "./helpers";
import type { DigitalDocumentSchema } from "./types";

/** Relative path to the resume PDF; mirrors the registry.ts entry. */
const RESUME_PATH = "SumitResume.pdf";

/**
 * Builds the DigitalDocumentSchema for the portfolio resume.
 * The author field is a cross-reference (@id only) to the Person entity.
 */
export function buildResumeSchema(): DigitalDocumentSchema {
  return {
    "@type": "DigitalDocument",
    "@id": ENTITY_IDS.RESUME,
    name: `${AboutMe.Name} \u2013 Resume`,
    url: absoluteUrl(RESUME_PATH),
    encodingFormat: "application/pdf",
    description: `Professional resume of ${AboutMe.Name}, ${AboutMe.jobTitle}.`,
    author: idRef(ENTITY_IDS.PERSON),
  };
}
