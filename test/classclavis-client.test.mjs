import test from "node:test";
import assert from "node:assert/strict";
import {
  authorizedApplicationUrl,
  clearClassClavisConnection,
  connectionExpiresAt,
  connectWithAccessCode,
  createClassClavisClient,
  importClassClavisConnection,
  preservePermanentOwnerConnection
} from "../src/classclavis-client.js";

function token(payload) {
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `header.${encoded}.signature`;
}

function storage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) || null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key)
  };
}

test("aceita HTTPS remoto e remove a concessão do endereço", () => {
  const target = storage();
  let cleanUrl = "";
  const imported = importClassClavisConnection({
    hash: "#clavis=https%3A%2F%2Fclassclavis.example%2Fapi%2Fv1&grant=abc",
    pathname: "/classatrium/",
    search: ""
  }, target, { replaceState: (_state, _title, value) => { cleanUrl = value; } });
  assert.equal(imported, true);
  assert.equal(target.getItem("classatrium_classclavis_api"), "https://classclavis.example/api/v1");
  assert.equal(cleanUrl, "/classatrium/");
});

test("recusa HTTP remoto e aceita HTTP apenas no desenvolvimento local", () => {
  assert.throws(() => importClassClavisConnection({ hash: "#clavis=http%3A%2F%2Fexample.org&grant=abc", pathname: "/", search: "" }, storage(), null), /invalid_classclavis_url/);
  assert.equal(importClassClavisConnection({ hash: "#clavis=http%3A%2F%2F127.0.0.1%3A4174%2Fapi%2Fv1&grant=abc", pathname: "/", search: "" }, storage(), null), true);
});

test("interpreta expiração e elimina conexão expirada", async () => {
  const target = storage();
  target.setItem("classatrium_classclavis_api", "https://classclavis.example/api/v1");
  target.setItem("classatrium_classclavis_grant", "expired");
  const expired = token({ exp: "2026-01-01T00:00:00.000Z" });
  assert.equal(connectionExpiresAt(expired).toISOString(), "2026-01-01T00:00:00.000Z");
  await assert.rejects(() => createClassClavisClient({ apiBase: "https://classclavis.example/api/v1", accessToken: expired, storage: target }).getPortal(), /classclavis_grant_expired/);
  assert.equal(target.getItem("classatrium_classclavis_api"), null);
  assert.equal(target.getItem("classatrium_classclavis_grant"), null);
});

test("encerramento manual remove somente a conexão da sessão", () => {
  const target = storage();
  target.setItem("classatrium_classclavis_api", "x");
  target.setItem("classatrium_classclavis_grant", "y");
  clearClassClavisConnection(target);
  assert.equal(target.getItem("classatrium_classclavis_api"), null);
  assert.equal(target.getItem("classatrium_classclavis_grant"), null);
});

test("troca código pessoal por uma concessão temporária e salva somente na sessão", async () => {
  const target = storage();
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "https://classclavis.example/api/v1/sessions/user");
    assert.deepEqual(JSON.parse(options.body), { accessCode: "codigo-pessoal-seguro" });
    return new Response(JSON.stringify({ accessToken: "grant", apiBase: "https://classclavis.example/api/v1", expiresAt: "2027-01-01T00:00:00.000Z" }), { status: 201, headers: { "Content-Type": "application/json" } });
  };
  try {
    const result = await connectWithAccessCode(" codigo-pessoal-seguro ", { apiBase: "https://classclavis.example/api/v1", storage: target });
    assert.equal(result.accessToken, "grant");
    assert.equal(target.getItem("classatrium_classclavis_api"), "https://classclavis.example/api/v1");
    assert.equal(target.getItem("classatrium_classclavis_grant"), "grant");
  } finally { globalThis.fetch = originalFetch; }
});

test("proprietário confirmado promove a conexão atual ao armazenamento permanente", () => {
  const beforeLocal = globalThis.localStorage;
  const beforeSession = globalThis.sessionStorage;
  const local = storage();
  const temporary = storage();
  Object.defineProperty(globalThis, "localStorage", { value: local, configurable: true });
  Object.defineProperty(globalThis, "sessionStorage", { value: temporary, configurable: true });
  temporary.setItem("classatrium_classclavis_api", "https://classclavis.example/api/v1");
  temporary.setItem("classatrium_classclavis_grant", token({ exp: "9999-12-31T23:59:59.999Z", permanent: true }));
  try {
    assert.equal(preservePermanentOwnerConnection(), true);
    assert.equal(local.getItem("classatrium_classclavis_api"), "https://classclavis.example/api/v1");
    assert.match(local.getItem("classatrium_classclavis_grant"), /^header\./);
  } finally {
    Object.defineProperty(globalThis, "localStorage", { value: beforeLocal, configurable: true });
    Object.defineProperty(globalThis, "sessionStorage", { value: beforeSession, configurable: true });
  }
});

test("não mantém dados quando o código pessoal é recusado", async () => {
  const target = storage();
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify({ error: "invalid_or_expired_access" }), { status: 401, headers: { "Content-Type": "application/json" } });
  try {
    await assert.rejects(() => connectWithAccessCode("codigo-invalido", { apiBase: "https://classclavis.example/api/v1", storage: target }), /invalid_or_expired_access/);
    assert.equal(target.getItem("classatrium_classclavis_grant"), null);
  } finally { globalThis.fetch = originalFetch; }
});

test("emite concessão mínima para o ClassPuente e a transporta somente no fragmento", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "https://classclavis.example/api/v1/authorizations/check");
    assert.equal(options.headers.Authorization, "Bearer portal-grant");
    assert.deepEqual(JSON.parse(options.body), { app: "classpuente", capability: "activity.configure" });
    return new Response(JSON.stringify({ allowed: true, grantToken: "puente-grant" }), { status: 200, headers: { "Content-Type": "application/json" } });
  };
  try {
    const decision = await createClassClavisClient({ apiBase: "https://classclavis.example/api/v1", accessToken: "portal-grant" }).authorizeApplication("classpuente", "activity.configure");
    const target = new URL(authorizedApplicationUrl("https://puente.example/", decision.apiBase, decision.grantToken));
    assert.equal(target.search, "");
    assert.equal(new URLSearchParams(target.hash.slice(1)).get("grant"), "puente-grant");
    assert.equal(new URLSearchParams(target.hash.slice(1)).get("clavis"), "https://classclavis.example/api/v1");
  } finally { globalThis.fetch = originalFetch; }
});

test("solicita ao gateway a URL oficial e a concessão antes de lançar qualquer ferramenta", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "https://classclavis.example/api/v1/app-launches");
    assert.equal(options.headers.Authorization, "Bearer portal-grant");
    assert.deepEqual(JSON.parse(options.body), { app: "classauthor", capability: "app.launch" });
    return new Response(JSON.stringify({ allowed: true, app: "classauthor", capability: "app.launch", launchUrl: "https://author.example/", grantToken: "author-grant", gatewayMode: "application-grant" }), { status: 200, headers: { "Content-Type": "application/json" } });
  };
  try {
    const decision = await createClassClavisClient({ apiBase: "https://classclavis.example/api/v1", accessToken: "portal-grant" }).authorizeLaunch("classauthor");
    const target = new URL(authorizedApplicationUrl(decision.launchUrl, decision.apiBase, decision.grantToken));
    assert.equal(target.origin, "https://author.example");
    assert.equal(target.search, "");
    assert.equal(new URLSearchParams(target.hash.slice(1)).get("grant"), "author-grant");
  } finally { globalThis.fetch = originalFetch; }
});

test("catálogo do ClassClavis prevalece sobre a cópia visual local", async () => {
  const originalFetch = globalThis.fetch;
  const grant = token({ exp: "9999-12-31T23:59:59.999Z", permanent: true });
  globalThis.fetch = async (url) => {
    if (url === "./data/apps.json") {
      return new Response(JSON.stringify([{ slug: "classatelier", version: "1.39.1", launchUrl: "https://antigo.example/", icon: "./icone.svg", subtitle: "editor" }]), { status: 200 });
    }
    assert.equal(url, "https://classclavis.example/api/v1/me/apps");
    return new Response(JSON.stringify({ applications: [{ slug: "classatelier", version: "1.40.1", launchUrl: "https://atual.example/", status: "active" }] }), { status: 200 });
  };
  try {
    const portal = await createClassClavisClient({ apiBase: "https://classclavis.example/api/v1", accessToken: grant }).getPortal();
    assert.equal(portal.applications[0].version, "1.40.1");
    assert.equal(portal.applications[0].launchUrl, "https://atual.example/");
    assert.equal(portal.applications[0].icon, "./icone.svg");
    assert.equal(portal.applications[0].subtitle, "editor");
  } finally { globalThis.fetch = originalFetch; }
});
