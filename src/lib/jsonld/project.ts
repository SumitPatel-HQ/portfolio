import type { ProjectItem } from "@/data/projects.data";
import { ENTITY_IDS, getProjectEntityId, getProjectPageId } from "./entityIds";
import { absoluteUrl, idRef, slugify, withGraph } from "./helpers";
import type { BreadcrumbItem, BreadcrumbListSchema, SoftwareApplicationSchema, WebPageSchema } from "./types";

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
  const slug = slugify(project.name);
  const url = absoluteUrl(`/projects/${slug}`);
  const page: WebPageSchema = {
    "@type": "ItemPage",
    "@id": getProjectPageId(slug),
    name: project.name,
    description: project.description,
    url,
    mainEntity: idRef(getProjectEntityId(slug)),
    ...(project.repoUrl ? { relatedLink: project.repoUrl } : {}),
    breadcrumb: buildBreadcrumbSchema([
      { name: "Home", url: absoluteUrl("/") },
      { name: "Projects", url: absoluteUrl("/projects") },
      { name: project.name, url },
    ]),
  };
  const software: SoftwareApplicationSchema = {
    "@type": "SoftwareApplication",
    "@id": getProjectEntityId(slug),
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
