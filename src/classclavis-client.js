const API_KEY = "classatrium_classclavis_api";
const TOKEN_KEY = "classatrium_classclavis_token";

export function importClassClavisConnection(location = globalThis.location, storage = globalThis.sessionStorage) {
  const params = new URLSearchParams(location.hash.replace(/^#/, ""));
  const apiBase = params.get("clavis");
  const token = params.get("token");
  if (!apiBase && !token) return false;
  if (!apiBase || !token) throw new Error("incomplete_classclavis_connection");
  const parsed = new URL(apiBase);
  if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error("invalid_classclavis_url");
  storage.setItem(API_KEY, parsed.href.replace(/\/$/, ""));
  storage.setItem(TOKEN_KEY, token);
  history.replaceState(null, "", `${location.pathname}${location.search}`);
  return true;
}

export function createClassClavisClient({
  apiBase = globalThis.sessionStorage?.getItem(API_KEY) || "",
  accessToken = globalThis.sessionStorage?.getItem(TOKEN_KEY) || "",
  fixtureUrl = "./data/apps.json"
} = {}) {
  return {
    async getPortal() {
      if (apiBase) {
        if (!accessToken) throw new Error("classclavis_token_missing");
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
          applications: portal.applications.map((app) => ({
            ...details.get(app.slug),
            ...app,
            status: app.status === "active" ? "available" : app.status
          }))
        };
      }
      const response = await fetch(fixtureUrl);
      if (!response.ok) throw new Error("fixture_unavailable");
      return {
        mode: "demonstration",
        user: { displayName: "Rogério Bittencourt", role: "Proprietário" },
        applications: await response.json()
      };
    }
  };
}
