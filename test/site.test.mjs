import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("catálogo tem slugs únicos e estados conhecidos", () => {
  const apps = JSON.parse(readFileSync(new URL("../data/apps.json", import.meta.url), "utf8"));
  assert.equal(apps.length, 9);
  assert.equal(new Set(apps.map((app) => app.slug)).size, apps.length);
  assert.equal(apps.every((app) => ["available", "pilot", "planned"].includes(app.status)), true);
});

test("página identifica claramente o modo demonstrativo", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /Homologação · dados demonstrativos/);
  assert.match(html, /ClassAtrium v0\.2\.0/);
  assert.doesNotMatch(html, /password|api[_-]?key|secret/i);
});
