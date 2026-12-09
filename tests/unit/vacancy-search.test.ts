import assert from "node:assert/strict";
import { test } from "node:test";
import { getApplyUrl, listVacancyFixtures } from "../../lib/vacancy-fixtures.ts";
import { readFilters, resultsHref, searchVacancies } from "../../lib/vacancy-search.ts";

test("search combines filters and excludes closed jobs", () => {
  const filters = readFilters({ q: " РАЗРАБОТЧИК ", occupation: "backend", format: "remote" });
  const result = searchVacancies(filters);
  assert.equal(result.kind, "results");
  assert.deepEqual(result.items.map(({ title }) => title), ["Разработчик платформы"]);
  const closed = searchVacancies(readFilters({ q: "Инженер данных" }));
  assert.equal(closed.kind, "results");
  assert.equal(closed.total, 0);
});

test("pagination preserves filters and clamps out-of-range pages", () => {
  const filters = readFilters({ q: "разработчик", page: "99" });
  assert.equal(resultsHref("/vakansii", filters, 2), "/vakansii?q=" + encodeURIComponent(filters.q) + "&page=2");
  const result = searchVacancies(readFilters({ page: "99" }));
  assert.equal(result.kind, "results");
  assert.equal(result.page, 2);
  assert.equal(result.total, 5);
});

test("invalid query values are ignored and occupation route takes precedence", () => {
  assert.deepEqual(readFilters({ format: "__proto__", page: "-1", occupation: ["design", "backend"] }, "frontend"), {
    q: "", format: undefined, page: 1, occupation: "frontend",
  });
});

test("adapter failure is distinct from an empty result", () => {
  const result = searchVacancies(readFilters({}), () => { throw new Error("fixture unavailable"); });
  assert.deepEqual(result, { kind: "unavailable" });
});

test("apply link must match the active fixture's exact HTTPS destination", () => {
  const [active] = listVacancyFixtures();
  assert.ok(getApplyUrl(active));
  for (const applyUrl of ["javascript:alert(1)", "https://primer.example.invalid.evil.invalid/jobs/frontend",
    "https://user@primer.example.invalid/jobs/frontend", "https://primer.example.invalid/jobs/frontend?redirect=elsewhere"]) {
    assert.equal(getApplyUrl({ ...active, applyUrl }), null);
  }
  assert.equal(getApplyUrl({ ...active, status: "stale" }), null);
  assert.equal(getApplyUrl({ ...active, status: "closed" }), null);
});
