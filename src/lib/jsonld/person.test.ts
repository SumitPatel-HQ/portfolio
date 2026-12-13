import { deepStrictEqual, match, ok } from "node:assert/strict";
import { test } from "node:test";
import { buildPersonSchema } from "./index";

test("describes current study without claiming alumni status or a credential", () => {
  const person = buildPersonSchema();

  ok(!("alumniOf" in person));
  ok(!("hasCredential" in person));
  deepStrictEqual(person.affiliation, { "@id": "https://sumitvpatel.dev/#education-vcet" });
  match(person.description ?? "", /B\.E in Artificial Intelligence & Data Science \(currently pursuing\)/);
});
