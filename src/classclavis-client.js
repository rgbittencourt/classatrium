export function createClassClavisClient({ apiBase = "", fixtureUrl = "./data/apps.json" } = {}) {
  return {
    async getPortal() {
      if (apiBase) {
        const response = await fetch(`${apiBase.replace(/\/$/, "")}/me/apps`, { credentials: "include" });
        if (!response.ok) throw new Error("classclavis_unavailable");
        return response.json();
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
