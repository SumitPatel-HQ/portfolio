import { deepStrictEqual, equal } from "node:assert/strict";
import { test } from "node:test";
import { PROJECTS } from "@/data/projects.data";
import { buildProjectGraph, buildProjectsCollectionGraph } from "./index";

test("lists approved projects in portfolio order with links to their existing entities", () => {
  const unapproved = { ...PROJECTS[0], name: "Unapproved", structuredData: undefined };
  const { "@graph": [page, list] } = buildProjectsCollectionGraph([
    PROJECTS[0], unapproved, ...PROJECTS.slice(1),
  ]);
  equal(page["@type"], "CollectionPage");
  equal(page["@id"], "https://sumitvpatel.dev/projects#collection");
  equal(page.url, "https://sumitvpatel.dev/projects");
  deepStrictEqual(page.mainEntity, { "@id": "https://sumitvpatel.dev/projects#itemlist" });
  equal(list["@type"], "ItemList");
  equal(list["@id"], page.mainEntity["@id"]);
  equal(list.numberOfItems, 5);
  deepStrictEqual(list.itemListElement.map(({ position, item }) => [position, item.name]), [
    [1, "QueryCraft"], [2, "Sentira"], [3, "Rosey"], [4, "ImaginaLab"], [5, "FixIt"],
  ]);
  for (const { position, item } of list.itemListElement) {
    const { "@graph": [detail, software] } = buildProjectGraph(PROJECTS[position - 1])!;
    equal(item["@id"], detail["@id"]);
    equal(item.url, detail.url);
    deepStrictEqual(item.mainEntity, { "@id": software["@id"] });
  }
});

test("an empty collection has zero entries", () => {
  const { "@graph": [, list] } = buildProjectsCollectionGraph([]);
  equal(list.numberOfItems, 0);
  deepStrictEqual(list.itemListElement, []);
});
