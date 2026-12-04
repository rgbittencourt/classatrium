const API_KEY = "classatrium_classclavis_api";
const GRANT_KEY = "classatrium_classclavis_grant";
const DEFAULT_CLASSCLAVIS_API = "https://classclavis-homologacao.rogerio-bittencourt-1a9.workers.dev/api/v1";

function grantPayload(grant) {
  try {
    const encoded = grant.split(".")[1];
    if (!encoded) return null;
    const normalized = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
    return JSON.parse(globalThis.atob(padded));
  } catch {
    return null;
  }
}

export function connectionExpiresAt(grant) {
  const payload = grantPayload(grant);
  if (!payload?.exp) return null;
  const value = typeof payload.exp === "number" ? payload.exp * 1000 : Date.parse(payload.exp);
  return Number.isFinite(value) ? new Date(value) : null;
}

function storedConnection() {
  const persistent = globalThis.localStorage;
  const temporary = globalThis.sessionStorage;
  return {
    apiBase: persistent?.getItem(API_KEY) || temporary?.getItem(API_KEY) || "",
    accessToken: persistent?.getItem(GRANT_KEY) || temporary?.getItem(GRANT_KEY) || ""
  };
}

export function preservePermanentOwnerConnection() {
  const connection = storedConnection();
  if (!connection.apiBase || !connection.accessToken) return false;
  globalThis.localStorage?.setItem(API_KEY, connection.apiBase);
  globalThis.localStorage?.setItem(GRANT_KEY, connection.accessToken);
  return true;
}

export function clearClassClavisConnection(storage) {
  const targets = storage ? [storage] : [globalThis.localStorage, globalThis.sessionStorage];
  targets.forEach((target) => {
    target?.removeItem(API_KEY);
    target?.removeItem(GRANT_KEY);
  });
}

export async function connectWithAccessCode(accessCode, {
  apiBase = DEFAULT_CLASSCLAVIS_API,
  storage = globalThis.sessionStorage
} = {}) {
  const response = await fetch(`${apiBase.replace(/\/$/, "")}/sessions/user`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ accessCode: String(accessCode || "").trim() })
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || "classclavis_access_denied");
  }
  const session = await response.json();
  const target = session.permanent ? (globalThis.localStorage || storage) : storage;
  clearClassClavisConnection();
  target.setItem(API_KEY, String(session.apiBase || apiBase).replace(/\/$/, ""));
  target.setItem(GRANT_KEY, session.accessToken);
  if (session.permanent && globalThis.sessionStorage && globalThis.sessionStorage !== target) {
    globalThis.sessionStorage.setItem(API_KEY, String(session.apiBase || apiBase).replace(/\/$/, ""));
    globalThis.sessionStorage.setItem(GRANT_KEY, session.accessToken);
  }
  return session;
}

export function importClassClavisConnection(location = globalThis.location, storage = globalThis.sessionStorage, browserHistory = globalThis.history) {
  const params = new URLSearchParams(location.hash.replace(/^#/, ""));
  const apiBase = params.get("clavis");
  const grant = params.get("grant");
  if (!apiBase && !grant) return false;
  if (!apiBase || !grant) throw new Error("incomplete_classclavis_connection");
  const parsed = new URL(apiBase);
  const localHttp = parsed.protocol === "http:" && ["127.0.0.1", "localhost"].includes(parsed.hostname);
  if (parsed.protocol !== "https:" && !localHttp) throw new Error("invalid_classclavis_url");
  const target = grantPayload(grant)?.permanent ? (globalThis.localStorage || storage) : storage;
  clearClassClavisConnection();
  target.setItem(API_KEY, parsed.href.replace(/\/$/, ""));
  target.setItem(GRANT_KEY, grant);
  browserHistory?.replaceState(null, "", `${location.pathname}${location.search}`);
  return true;
}

export function createClassClavisClient({
  apiBase = storedConnection().apiBase,
  accessToken = storedConnection().accessToken,
  storage = grantPayload(accessToken)?.permanent ? globalThis.localStorage : globalThis.sessionStorage,
  fixtureUrl = "./data/apps.json"
} = {}) {
  return {
    async getPortal() {
      if (apiBase) {
        if (!accessToken) throw new Error("classclavis_grant_missing");
        const expiresAt = connectionExpiresAt(accessToken);
        if (!expiresAt || expiresAt <= new Date()) {
          clearClassClavisConnection(storage);
          throw new Error("classclavis_grant_expired");
        }
        const [catalogResponse, portalResponse] = await Promise.all([
          fetch(fixtureUrl),
          fetch(`${apiBase.replace(/\/$/, "")}/me/apps`, {
            headers: { Authorization: `Bearer ${accessToken}` }
          })
        ]);
        const response = portalResponse;
        if (!response.ok) throw new Error("classclavis_unavailable");
        if (!catalogResponse.ok) throw new Error("fixture_unavailable");
        const [portal, catalog] = await Promise.all([response.json(), catalogResponse.json()]);
        const details = new Map(catalog.map((app) => [app.slug, app]));
        return {
          ...portal,
          connectionExpiresAt: expiresAt.toISOString(),
          connectionPermanent: Boolean(grantPayload(accessToken)?.permanent),
          applications: portal.applications.map((app) => {
            const catalogEntry = details.get(app.slug) || {};
            return {
              ...catalogEntry,
              ...app,
              launchUrl: app.launchUrl || catalogEntry.launchUrl,
              manualUrl: app.manualUrl || catalogEntry.manualUrl,
              icon: app.icon || catalogEntry.icon,
              status: app.status === "active" ? "available" : app.status
            };
          })
        };
      }
      throw new Error("classclavis_access_required");
    },
    async authorizeApplication(app, capability, resourceId = "") {
      if (!apiBase || !accessToken) throw new Error("classclavis_access_required");
      const response = await fetch(`${apiBase.replace(/\/$/, "")}/authorizations/check`, {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({ app, capability, ...(resourceId ? { resourceId } : {}) })
      });
      const decision = await response.json().catch(() => ({}));
      if (!response.ok || !decision.allowed || !decision.grantToken) {
        throw new Error(decision.reason || decision.error || "classclavis_authorization_denied");
      }
      return { ...decision, apiBase: apiBase.replace(/\/$/, "") };
    },
    async authorizeLaunch(app, capability = "app.launch") {
      if (!apiBase || !accessToken) throw new Error("classclavis_access_required");
      const response = await fetch(`${apiBase.replace(/\/$/, "")}/app-launches`, {
        method: "POST",
        headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({ app, capability })
      });
      const decision = await response.json().catch(() => ({}));
      if (!response.ok || !decision.allowed || !decision.grantToken || !decision.launchUrl) {
        throw new Error(decision.reason || decision.error || "classclavis_launch_denied");
      }
      return { ...decision, apiBase: apiBase.replace(/\/$/, "") };
    }
  };
}

export function authorizedApplicationUrl(launchUrl, apiBase, grantToken) {
  const target = new URL(launchUrl);
  const params = new URLSearchParams(target.hash.replace(/^#/, ""));
  params.set("clavis", String(apiBase || "").replace(/\/$/, ""));
  params.set("grant", grantToken);
  target.hash = params.toString();
  return target.href;
}
