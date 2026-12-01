import test from "node:test";
import assert from "node:assert/strict";
import {
  clearClassClavisConnection,
  connectionExpiresAt,
  createClassClavisClient,
  importClassClavisConnection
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
