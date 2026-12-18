import type { ProjectItem } from "@/data/projects.data";
import { ENTITY_IDS, getProjectEntityId, getProjectPageId } from "./entityIds";
import { absoluteUrl, idRef, slugify, withGraph } from "./helpers";
import type { BreadcrumbItem, BreadcrumbListSchema, CollectionPageSchema, ItemListSchema, SoftwareApplicationSchema, WebPageSchema } from "./types";

function getProjectPageIdentity(name: string) {
  const slug = slugify(name);
  return {
    "@type": "ItemPage" as const,
    "@id": getProjectPageId(slug),
    name,
    url: absoluteUrl(`/projects/${slug}`),
    mainEntity: idRef(getProjectEntityId(slug)),
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): BreadcrumbListSchema {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

/** Only projects with owner-approved facts may emit a project graph. */
export function buildProjectGraph(project: ProjectItem) {
  if (!project.structuredData) return null;
  const identity = getProjectPageIdentity(project.name);
  const page: WebPageSchema = {
    ...identity,
    description: project.description,
    ...(project.repoUrl ? { relatedLink: project.repoUrl } : {}),
    breadcrumb: buildBreadcrumbSchema([
      { name: "Home", url: absoluteUrl("/") },
      { name: "Projects", url: absoluteUrl("/projects") },
      { name: project.name, url: identity.url },
    ]),
  };
  const software: SoftwareApplicationSchema = {
    "@type": "SoftwareApplication",
    "@id": identity.mainEntity["@id"],
    name: project.name,
    description: project.description,
    ...(project.href ? { url: project.href } : {}),
    creator: idRef(ENTITY_IDS.PERSON),
    ...(project.structuredData.category ? { applicationCategory: project.structuredData.category } : {}),
    ...(project.solution.length ? { featureList: project.solution.join("\n") } : {}),
  };
  const nodes: [WebPageSchema, SoftwareApplicationSchema] = [page, software];
  return { ...withGraph(nodes), "@graph": nodes };
}

/** Use published listing order and include only projects with approved mappings. */
export function buildProjectsCollectionGraph(projects: readonly ProjectItem[]) {
  const itemListElement: ItemListSchema["itemListElement"] = projects
    .filter((project) => project.structuredData)
    .map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: getProjectPageIdentity(project.name),
    }));

  const page: CollectionPageSchema = {
    "@type": "CollectionPage",
    "@id": ENTITY_IDS.COLLECTION_PROJECTS,
    name: "Projects",
    url: absoluteUrl("/projects"),
    creator: idRef(ENTITY_IDS.PERSON),
    mainEntity: idRef(ENTITY_IDS.ITEMLIST_PROJECTS),
  };
  const list: ItemListSchema = {
    "@type": "ItemList",
    "@id": ENTITY_IDS.ITEMLIST_PROJECTS,
    name: "Projects",
    numberOfItems: itemListElement.length,
    itemListElement,
  };
  const nodes: [CollectionPageSchema, ItemListSchema] = [page, list];
  return { ...withGraph(nodes), "@graph": nodes };
}
