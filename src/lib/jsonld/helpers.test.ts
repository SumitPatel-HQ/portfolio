import { deepStrictEqual, doesNotMatch } from "node:assert/strict";
import { test } from "node:test";
import { serializeJsonLd } from "./helpers";

test("preserves HTML-like text without exposing markup in the script body", () => {
  const schema = {
    "@type": "Person",
    description: 'A literal </script> followed by <strong>text & "quotes"</strong>.',
  };

  const serialized = serializeJsonLd(schema);

  doesNotMatch(serialized, /</);
  deepStrictEqual(JSON.parse(serialized), schema);
});
