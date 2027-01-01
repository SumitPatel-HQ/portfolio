/**
 * place.ts
 *
 * Builds the Place schema for the global entity graph.
 *
 * Data sources:
 *   - src/data/socialLinks.ts  — city/region from Location entry username
 *   - src/data/aboutmyself.data.ts — country from EducationDetail[0].country
 *
 * The Place entity is consumed by person.ts via homeLocation and is
 * emitted as a standalone node in buildGlobalGraph().
 */

import { socials } from "@/data/socialLinks";
import { AboutMe } from "@/data/aboutmyself.data";
import { ENTITY_IDS } from "./entityIds";
import type { PlaceSchema } from "./types";

/**
 * Builds the PlaceSchema representing Virar, Maharashtra, India.
 *
 * - City and region are extracted from the "Location" entry in socials
 *   (username: "Virar, Maharashtra") by splitting on ", ".
 * - Country comes from AboutMe.EducationDetail[0].country.
 */
export function buildPlaceSchema(): PlaceSchema {
  const locationEntry = socials.find((s) => s.label === "Location");
  const [addressLocality = "Virar", addressRegion = "Maharashtra"] =
    locationEntry?.username?.split(", ") ?? [];

  const addressCountry =
    AboutMe.EducationDetail[0]?.country ?? "India";

  return {
    "@type": "Place",
    "@id": ENTITY_IDS.PLACE_VIRAR,
    name: locationEntry?.username ?? "Virar, Maharashtra",
    address: {
      "@type": "PostalAddress",
      addressLocality,
      addressRegion,
      addressCountry,
    },
  };
}
