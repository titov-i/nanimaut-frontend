import assert from "node:assert/strict";
import { test } from "node:test";
import { listVacancyFixtures } from "../../lib/vacancy-fixtures.ts";

test("the fixture adapter returns stable synthetic data with unknown salary", () => {
  const fixtures = listVacancyFixtures();

  assert.ok(fixtures.length > 0);
  assert.deepEqual(fixtures, listVacancyFixtures());
  assert.equal(new Set(fixtures.map(({ id }) => id)).size, fixtures.length);
  assert.ok(fixtures.every(({ id }) => id.startsWith("fixture-")));
  assert.ok(fixtures.some(({ salary }) => salary === null));
});

test("calls return independent lists and records", () => {
  const first = listVacancyFixtures();
  const second = listVacancyFixtures();

  assert.notStrictEqual(first, second);
  assert.notStrictEqual(first[0], second[0]);
});
