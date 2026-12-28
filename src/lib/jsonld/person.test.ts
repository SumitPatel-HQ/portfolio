import { deepStrictEqual, match, ok } from "node:assert/strict";
import { test } from "node:test";
import { buildContactPointSchemas, buildPersonSchema, ENTITY_IDS } from "./index";

test("describes current study without claiming alumni status or a credential", () => {
  const person = buildPersonSchema();

  ok(!("alumniOf" in person));
  ok(!("hasCredential" in person));
  deepStrictEqual(person.affiliation, { "@id": "https://sumitvpatel.dev/#education-vcet" });
  match(person.description ?? "", /B\.E in Artificial Intelligence & Data Science \(currently pursuing\)/);
});

test("links Person.contactPoint by @id to a minimal email ContactPoint node", () => {
  const person = buildPersonSchema();
  const [emailContact] = buildContactPointSchemas();

  deepStrictEqual(person.contactPoint, [{ "@id": ENTITY_IDS.CONTACTPOINT_EMAIL }]);
  deepStrictEqual(emailContact["@type"], "ContactPoint");
  deepStrictEqual(emailContact["@id"], ENTITY_IDS.CONTACTPOINT_EMAIL);
  ok(emailContact.email && !emailContact.email.startsWith("mailto:"));
  deepStrictEqual(emailContact.availableLanguage, "en");
  ok(!("contactType" in emailContact));
  ok(!("areaServed" in emailContact));
});
