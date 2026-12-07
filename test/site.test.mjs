import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

test("catálogo tem slugs únicos e estados conhecidos", () => {
  const apps = JSON.parse(readFileSync(new URL("../data/apps.json", import.meta.url), "utf8"));
  assert.equal(apps.length, 10);
  assert.equal(new Set(apps.map((app) => app.slug)).size, apps.length);
  const atrium = apps.find((app) => app.slug === "classatrium");
  const notlibro = apps.find((app) => app.slug === "classnotlibro");
  assert.equal(atrium.icon, "./svg/classatrium-icone-app.svg");
  assert.equal(atrium.status, "available");
  assert.equal(notlibro.status, "available");
  assert.equal(apps.every((app) => ["available", "pilot", "planned"].includes(app.status)), true);
  assert.equal(apps.every((app) => app.subtitle && existsSync(new URL(`../${app.icon.replace(/^\.\//, "")}`, import.meta.url))), true);
  assert.equal(apps.every((app) => /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(app.version)), true);
  assert.equal(apps.filter((app) => app.status !== "planned").every((app) => /^https:\/\//.test(app.manualUrl)), true);
});

test("página identifica claramente o acesso protegido", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(html, /Acesso protegido/);
  assert.match(html, /Nenhuma ferramenta liberada/);
  assert.match(html, /v0\.19\.0/);
  assert.doesNotMatch(html, /password|api[_-]?key|secret/i);
});

test("capa permanece separada do catálogo até a entrada do usuário", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const app = readFileSync(new URL("../src/app.js", import.meta.url), "utf8");
  assert.match(html, /id="enter-atrium"/);
  assert.match(html, /id="atrium-tools"[^>]+hidden/);
  assert.match(html, /id="atrium-journey"[^>]+hidden/);
  assert.match(html, /id="back-to-cover"/);
  assert.match(app, /setAtriumView/);
  assert.match(app, /#ferramentas/);
});

test("integração guarda conexão somente na sessão e não contém credenciais fixas", () => {
  const client = readFileSync(new URL("../src/classclavis-client.js", import.meta.url), "utf8");
  assert.match(client, /sessionStorage/);
  assert.match(client, /app-launches/);
  assert.match(client, /Authorization/);
  assert.match(client, /params\.get\("grant"\)/);
  assert.doesNotMatch(client, /params\.get\("token"\)/);
  assert.match(client, /localStorage/);
  assert.doesNotMatch(client, /test-owner-token|Bearer\s+[A-Za-z0-9_-]{16,}/);
});

test("rodapé e pacote apresentam a versão semântica 0.19.0", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.match(html, /v0\.19\.0/);
  assert.equal(pkg.version, "0.19.0");
});

test("identifica o acesso global permanente do proprietário", () => {
  const app = readFileSync(new URL("../src/app.js", import.meta.url), "utf8");
  assert.match(app, /Proprietário · acesso global permanente/);
  assert.doesNotMatch(app, /Acesso temporário até/);
});

test("cards atualizam versões automaticamente pelo ClassClavis", () => {
  const app = readFileSync(new URL("../src/app.js", import.meta.url), "utf8");
  assert.match(app, /VERSION_REFRESH_MS = 5 \* 60 \* 1000/);
  assert.match(app, /setInterval\(refreshApplicationVersions, VERSION_REFRESH_MS\)/);
  assert.match(app, /versionAutomatic/);
  assert.match(app, /Versão consultada automaticamente na aplicação/);
});

test("cartões e rodapé usam as marcas oficiais", () => {
  const app = readFileSync(new URL("../src/app.js", import.meta.url), "utf8");
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(app, /class="tool-identity"/);
  assert.match(app, /tool-identity__icon/);
  assert.doesNotMatch(app, /class="tool-mark"/);
  assert.match(html, /ifsc-institutional-mark\.png/);
  assert.match(html, /inovalab-signature\.png/);
  assert.match(html, /Class<em class="studio-footer-app">Atrium<\/em>/);
});

test("cabeçalho segue o padrão positivo do ClassAuthor", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const css = readFileSync(new URL("../session.css", import.meta.url), "utf8");
  assert.match(html, /classatrium-icone-app\.svg/);
  assert.match(html, /brand__wordmark/);
  assert.doesNotMatch(html, /classatrium-logo-horizontal-negativo\.svg/);
  assert.match(css, /background: rgba\(255,255,255,\.98\)/);
  assert.match(css, /border-bottom: 1px solid #c6ad76/);
});

test("favicon segue o padrão claro e arredondado do Ecossistema Class", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const favicon = readFileSync(new URL("../web/favicon.svg", import.meta.url), "utf8");
  assert.match(html, /favicon\.svg\?v=0\.19\.0/);
  assert.match(favicon, /<rect[^>]+rx="28"[^>]+fill="#FFF8ED"/);
  assert.match(favicon, /viewBox="0 0 128 128"/);
});
