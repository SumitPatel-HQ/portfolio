/**
 * types.ts
 *
 * TypeScript types for all JSON-LD schema objects used in this project.
 *
 * Design rules:
 * - Prefer explicit typed fields over `Record<string, unknown>` where possible.
 * - Use `Record<string, unknown>` only for fields with no practical TS equivalent.
 * - All types are plain objects — no class instances, no methods.
 */

// ── Primitives ────────────────────────────────────────────────────────────────

/** An entity reference by @id only (cross-page reference pattern). */
export type IdRef = {
  "@id": string;
};

/** Adds a Schema.org context to a single node for a future standalone script. */
export type WithContext<T extends SchemaBase> = T & {
  "@context": "https://schema.org";
};

/** Base properties shared by every schema object. */
export type SchemaBase = {
  "@type": string | string[];
  "@id"?: string;
};

// ── Sub-types ─────────────────────────────────────────────────────────────────

export type PostalAddressSchema = SchemaBase & {
  "@type": "PostalAddress";
  addressLocality: string;
  addressRegion: string;
  addressCountry: string;
};

export type PlaceSchema = SchemaBase & {
  "@type": "Place";
  "@id": string;
  name: string;
  address: PostalAddressSchema;
};

export type ContactPointSchema = SchemaBase & {
  "@type": "ContactPoint";
  "@id": string;
  contactType: string;
  email?: string;
  telephone?: string;
  availableLanguage: string;
  areaServed: string;
};

export type EducationalOrganizationSchema = SchemaBase & {
  "@type": "EducationalOrganization" | "CollegeOrUniversity";
  "@id": string;
  name: string;
  url?: string;
  address?: Pick<PostalAddressSchema, "addressCountry">;
};

/** Reserved for a future verified credential. Current study uses Person.affiliation. */
export type EducationEntrySchema = {
  "@type": "EducationalOccupationalCredential";
  credentialCategory: string;
  name: string;
  educationalLevel: string;
  recognizedBy: EducationalOrganizationSchema;
};

export type DigitalDocumentSchema = SchemaBase & {
  "@type": "DigitalDocument";
  "@id": string;
  name: string;
  url: string;
  encodingFormat: string;
  description?: string;
  author: IdRef;
};

export type ImageObjectSchema = SchemaBase & {
  "@type": "ImageObject";
  url: string;
  contentUrl?: string;
  caption?: string;
};

// ── Primary Schemas ───────────────────────────────────────────────────────────

export type PersonSchema = SchemaBase & {
  "@type": "Person";
  "@id": string;
  name: string;
  url: string;
  jobTitle: string;
  description?: string;
  image?: string | ImageObjectSchema;
  email?: string;
  telephone?: string;
  sameAs?: string[];
  knowsAbout?: string[];
  affiliation?: IdRef;
  homeLocation?: PlaceSchema | IdRef;
  contactPoint?: ContactPointSchema[];
  subjectOf?: DigitalDocumentSchema | IdRef;
};

export type WebSiteSchema = SchemaBase & {
  "@type": "WebSite";
  "@id": string;
  name: string;
  url: string;
  description?: string;
  inLanguage?: string;
  author?: IdRef;
  publisher?: IdRef;
  copyrightYear?: number;
};

// ── Planned Page and Project Schema Types ─────────────────────────────────────

export type BreadcrumbItemSchema = {
  "@type": "ListItem";
  position: number;
  name: string;
  item?: string;
};

export type BreadcrumbListSchema = SchemaBase & {
  "@type": "BreadcrumbList";
  "@id"?: string;
  itemListElement: BreadcrumbItemSchema[];
};

export type SoftwareApplicationSchema = SchemaBase & {
  "@type": "SoftwareApplication";
  "@id": string;
  name: string;
  url?: string;
  description: string;
  applicationCategory?: string;
  operatingSystem?: string;
  featureList?: string;
  softwareRequirements?: string;
  screenshot?: string;
  keywords?: string;
  creator: IdRef;
  offers?: {
    "@type": "Offer";
    price: string;
    priceCurrency: string;
  };
};

export type ItemListSchema = SchemaBase & {
  "@type": "ItemList";
  "@id": string;
  name: string;
  numberOfItems: number;
  itemListElement: {
    "@type": "ListItem";
    position: number;
    item: IdRef & {
      "@type": "ItemPage";
      name: string;
      url: string;
      mainEntity: IdRef;
    };
  }[];
};

export type CollectionPageSchema = SchemaBase & {
  "@type": "CollectionPage";
  "@id": string;
  name: string;
  url: string;
  description?: string;
  inLanguage?: string;
  creator: IdRef;
  mainEntity: IdRef;
  breadcrumb?: BreadcrumbListSchema;
};

export type WebPageSchema = SchemaBase & {
  "@type": "WebPage" | "AboutPage" | "ProfilePage" | "ContactPage" | "ItemPage";
  "@id": string;
  name: string;
  url: string;
  description?: string;
  inLanguage?: string;
  about?: IdRef;
  mainEntity?: IdRef;
  relatedLink?: string;
  breadcrumb?: BreadcrumbListSchema;
};

// ── Helper type for breadcrumb builder input ──────────────────────────────────

/** Input for a future breadcrumb builder, which can assign positions in order. */
export type BreadcrumbItem = {
  name: string;
  /** Full URL. Omit for the last item (current page) if no item link is needed. */
  url?: string;
};
