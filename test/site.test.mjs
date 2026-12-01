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
  assert.match(html, /ClassAtrium v0\.5\.0/);
  assert.doesNotMatch(html, /password|api[_-]?key|secret/i);
});

test("integração guarda conexão somente na sessão e não contém credenciais fixas", () => {
  const client = readFileSync(new URL("../src/classclavis-client.js", import.meta.url), "utf8");
  assert.match(client, /sessionStorage/);
  assert.match(client, /Authorization/);
  assert.match(client, /params\.get\("grant"\)/);
  assert.doesNotMatch(client, /params\.get\("token"\)/);
  assert.doesNotMatch(client, /localStorage/);
  assert.doesNotMatch(client, /test-owner-token|Bearer\s+[A-Za-z0-9_-]{16,}/);
});

test("rodapé e pacote apresentam a versão semântica 0.5.0", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.match(html, /ClassAtrium v0\.5\.0/);
  assert.equal(pkg.version, "0.5.0");
});
