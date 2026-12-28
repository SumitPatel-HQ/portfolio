import { deepStrictEqual, equal, ok } from "node:assert/strict";
import { test } from "node:test";
import { AboutMe } from "@/data/aboutmyself.data";
import { ENTITY_IDS } from "./entityIds";
import {
  buildEducationSchemas,
  buildVcetSchema,
} from "./index";

test("VCET schema includes PostalAddress without asserting a parent organization", () => {
  const detail = AboutMe.EducationDetail[0];
  const vcet = buildVcetSchema();

  equal(vcet["@type"], "CollegeOrUniversity");
  equal(vcet["@id"], ENTITY_IDS.EDUCATION_VCET);
  equal(vcet.name, detail.college);
  equal(vcet.url, detail.collegeUrl);
  ok(!("parentOrganization" in vcet));
  deepStrictEqual(vcet.address, {
    "@type": "PostalAddress",
    addressCountry: detail.country,
  });
});

test("buildEducationSchemas returns only the VCET schema", () => {
  const schemas = buildEducationSchemas();

  equal(schemas.length, 1);
  deepStrictEqual(schemas, [buildVcetSchema()]);
});
