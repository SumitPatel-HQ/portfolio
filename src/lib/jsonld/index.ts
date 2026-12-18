/**
 * src/lib/jsonld/index.ts
 *
 * Barrel export for the JSON-LD module.
 *
 * Application code always imports from "@/lib/jsonld" — never from deep paths
 * inside this directory. This keeps the public API surface stable even if
 * internal file names change.
 *
 * The global graph uses the builders below. The planned exports support
 * ProfilePage on `/`, AboutPage on `/about`, ContactPage on `/contact`,
 * CollectionPage and ItemList on `/projects`, and ItemPage and
 * SoftwareApplication on `/projects/[name]`. Breadcrumb types support
 * future route-level markup alongside those schemas.
 */

// Entity ID registry
export { ENTITY_IDS } from "./entityIds";

// Shared utilities
export {
  absoluteUrl,
  resolveImageKitUrl,
  serializeJsonLd,
  idRef,
  withGraph,
} from "./helpers";

// Shared types
export type {
  IdRef,
  SchemaBase,
  PersonSchema,
  WebSiteSchema,
  ContactPointSchema,
  PlaceSchema,
  PostalAddressSchema,
  EducationalOrganizationSchema,
  DigitalDocumentSchema,
  ImageObjectSchema,
} from "./types";

// Planned page, project, breadcrumb and standalone schema declarations
export { getProjectEntityId, getProjectPageId } from "./entityIds";
export { slugify, withContext } from "./helpers";
export type {
  WithContext,
  WebPageSchema,
  CollectionPageSchema,
  ItemListSchema,
  SoftwareApplicationSchema,
  BreadcrumbListSchema,
  BreadcrumbItem,
  BreadcrumbItemSchema,
} from "./types";

// ── Schema Builders ───────────────────────────────────────────────────────────

export { buildPersonSchema } from "./person";
export { buildProjectGraph, buildProjectsCollectionGraph, buildBreadcrumbSchema } from "./project";
export { buildWebsiteSchema } from "./website";
export { buildEducationSchemas, buildVcetSchema, buildMumbaiUniSchema } from "./education";
export { buildContactPointSchemas } from "./contact";
export { buildPlaceSchema } from "./place";
export { buildResumeSchema } from "./resume";

// ── Global Knowledge Graph ────────────────────────────────────────────────────

import { buildPersonSchema } from "./person";
import { buildWebsiteSchema } from "./website";
import { buildEducationSchemas } from "./education";
import { buildContactPointSchemas } from "./contact";
import { buildPlaceSchema } from "./place";
import { buildResumeSchema } from "./resume";
import { withGraph } from "./helpers";

/**
 * Assembles the complete global entity graph for the portfolio.
 *
 * Returns a single JSON-LD @context + @graph object containing:
 *   - Person (primary entity)
 *   - WebSite
 *   - CollegeOrUniversity (VCET)
 *   - EducationalOrganization (University of Mumbai)
 *   - ContactPoint (email)
 *   - Place (Virar, Maharashtra, India)
 *   - DigitalDocument (Resume)
 *
 * The root layout renders this graph in the initial HTML of its pages.
 * Person includes a contact description that shares its @id with a top-level
 * graph node. Other links between graph nodes use @id references.
 */
export function buildGlobalGraph(): {
  "@context": "https://schema.org";
  "@graph": import("./types").SchemaBase[];
} {
  return withGraph([
    buildPersonSchema(),
    buildWebsiteSchema(),
    ...buildEducationSchemas(),
    ...buildContactPointSchemas(),
    buildPlaceSchema(),
    buildResumeSchema(),
  ]);
}
