import { strictEqual } from "node:assert/strict";
import { test } from "node:test";
import { canonicalUrl } from "./index";

test("builds absolute site URLs with one slash after the origin", () => {
  const cases = [
    ["", "https://sumitvpatel.dev/"],
    ["/", "https://sumitvpatel.dev/"],
    ["///", "https://sumitvpatel.dev/"],
    ["about", "https://sumitvpatel.dev/about"],
    ["//about///", "https://sumitvpatel.dev/about"],
    ["/projects/querycraft/", "https://sumitvpatel.dev/projects/querycraft"],
    ["SumitResume.pdf", "https://sumitvpatel.dev/SumitResume.pdf"],
  ];

  for (const [pathname, expected] of cases) {
    strictEqual(canonicalUrl(pathname), expected, `Pathname: ${JSON.stringify(pathname)}`);
  }
});
