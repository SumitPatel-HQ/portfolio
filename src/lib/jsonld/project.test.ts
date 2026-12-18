import { deepStrictEqual, equal, ok, doesNotMatch } from "node:assert/strict";
import { test } from "node:test";
import { PROJECTS } from "@/data/projects.data";
import { buildProjectGraph, serializeJsonLd } from "./index";

test("approved projects link their page, application, creator and breadcrumb hierarchy", () => {
  for (const slug of ["querycraft", "sentira", "rosey", "imaginalab", "fixit"]) {
    const project = PROJECTS.find((p) => p.name.toLowerCase() === slug)!;
    const graph = buildProjectGraph(project)!;
    const [page, software] = graph["@graph"];
    equal(page.url, `https://sumitvpatel.dev/projects/${slug}`);
    deepStrictEqual(page.mainEntity, { "@id": `https://sumitvpatel.dev/projects/${slug}#software` });
    equal(software.url, project.href);
    deepStrictEqual(software.creator, { "@id": "https://sumitvpatel.dev/#person" });
    equal(page.relatedLink, project.repoUrl);
    deepStrictEqual(page.breadcrumb?.itemListElement, [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://sumitvpatel.dev/" },
      { "@type": "ListItem", position: 2, name: "Projects", item: "https://sumitvpatel.dev/projects" },
      { "@type": "ListItem", position: 3, name: project.name, item: `https://sumitvpatel.dev/projects/${slug}` },
    ]);
    ok(!("codeRepository" in software));
  }
});

test("omits the project graph when owner approval is absent", () => {
  const project = { ...PROJECTS[0], structuredData: undefined };
  equal(buildProjectGraph(project), null);
});

test("omits missing optional facts and safely preserves adversarial project text", () => {
  const project = { ...PROJECTS[0], description: '</script><img src=x onerror="alert(1)">', href: "", repoUrl: "", solution: [], structuredData: {} };
  const graph = buildProjectGraph(project)!;
  const [page, software] = graph["@graph"];
  for (const key of ["url", "featureList", "applicationCategory", "operatingSystem", "offers", "aggregateRating", "softwareRequirements"]) {
    ok(!(key in software), key);
  }
  ok(!("relatedLink" in page));
  const serialized = serializeJsonLd(graph);
  doesNotMatch(serialized, /</);
  equal(JSON.parse(serialized)["@graph"][1].description, project.description);
});
