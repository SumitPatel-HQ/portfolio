/**
 * helpers.ts
 *
 * Reusable utility functions consumed by all JSON-LD schema builders.
 *
 * Design rules:
 * - This file has NO knowledge of specific entities (Person, Projects, etc.).
 * - Imports only from src/lib/seo and src/lib/imagekit — never from data files.
 * - Schema builders import from this file. This file never imports from builders.
 */

import { canonicalUrl } from "@/lib/seo";
import { getIKUrl } from "@/lib/imagekit";
import type { IdRef, WithContext, SchemaBase } from "./types";

/**
 * Converts a relative pathname to a fully-qualified https://sumitvpatel.dev/...
 * URL. Delegates to canonicalUrl() from src/lib/seo to maintain consistency
 * with the existing SEO URL strategy (trailing-slash normalisation, etc.).
 */
export function absoluteUrl(path: string): string {
  return canonicalUrl(path);
}

/**
 * Resolves an image URL for use in JSON-LD `image` fields.
 * - If the input is already an absolute URL (starts with "http"), returns it as-is.
 * - Otherwise delegates to getIKUrl() from src/lib/imagekit to produce a CDN URL.
 */
export function resolveImageKitUrl(urlOrPath: string): string {
  if (urlOrPath.startsWith("http")) return urlOrPath;
  return getIKUrl(urlOrPath);
}

/**
 * Serialises a schema object (or array of schema objects) to a JSON string.
 * Escapes `<` so text inside the JSON cannot close the enclosing HTML script.
 */
export function serializeJsonLd(schema: object | object[]): string {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

/**
 * Returns a cross-entity reference object { "@id": id }.
 * Used wherever a schema property expects a reference to another entity
 * instead of an inline full definition.
 */
export function idRef(id: string): IdRef {
  return { "@id": id };
}

/**
 * Trims and lowercases a project name for use in future project schema IDs.
 */
export function slugify(name: string): string {
  return name.trim().toLowerCase();
}

/**
 * Adds the Schema.org context for a future standalone schema block.
 */
export function withContext<T extends SchemaBase>(schema: T): WithContext<T> {
  return {
    "@context": "https://schema.org",
    ...schema,
  };
}

/**
 * Wraps multiple schema objects in a single @context + @graph envelope.
 * Use this when emitting several schemas from the same page to avoid
 * multiple <script> tags with duplicate @context declarations.
 */
export function withGraph(schemas: SchemaBase[]): {
  "@context": "https://schema.org";
  "@graph": SchemaBase[];
} {
  return {
    "@context": "https://schema.org",
    "@graph": schemas,
  };
}
