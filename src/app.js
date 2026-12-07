import { authorizedApplicationUrl, clearClassClavisConnection, connectWithAccessCode, createClassClavisClient, importClassClavisConnection, preservePermanentOwnerConnection } from "./classclavis-client.js";

const categoryLabels = { authoring: "Autoria", learning: "Aprendizagem", management: "Gestão", reports: "Relatórios" };
const statusLabels = { available: "Disponível", pilot: "Piloto", planned: "Em preparação" };
const grid = document.querySelector("#tools-grid");
const empty = document.querySelector("#empty-tools");
const search = document.querySelector("#tool-search");
let applications = [];
let selectedFilter = "all";
let authorized = false;
const VERSION_REFRESH_MS = 5 * 60 * 1000;

const cover = document.querySelector(".hero");
const toolsView = document.querySelector("#atrium-tools");
const journeyView = document.querySelector("#atrium-journey");

function setAtriumView(view, { updateHistory = true } = {}) {
  const showTools = view === "tools";
  cover.hidden = showTools;
  toolsView.hidden = !showTools;
  journeyView.hidden = !showTools;
  cover.classList.toggle("hidden", showTools);
  toolsView.classList.toggle("hidden", !showTools);
  journeyView.classList.toggle("hidden", !showTools);
  document.body.classList.toggle("atrium-open", showTools);
  if (updateHistory) {
    history.pushState({ atriumView: view }, "", showTools ? "#ferramentas" : `${location.pathname}${location.search}`);
  }
  globalThis.scrollTo({ top: 0, behavior: "smooth" });
  if (showTools) document.querySelector("#tools-title").focus({ preventScroll: true });
}

document.querySelector("#enter-atrium").addEventListener("click", () => {
  if (authorized) setAtriumView("tools");
  else document.querySelector("#user-access-code").focus();
});
document.querySelector("#back-to-cover").addEventListener("click", () => setAtriumView("cover"));
globalThis.addEventListener("popstate", () => setAtriumView(authorized && location.hash === "#ferramentas" ? "tools" : "cover", { updateHistory: false }));
setAtriumView("cover", { updateHistory: false });

const escapeHtml = (value) => String(value ?? "").replace(/[&<>'"]/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;"
})[character]);

function render() {
  const query = search.value.trim().toLocaleLowerCase("pt-BR");
  const visible = applications.filter((app) =>
    (selectedFilter === "all" || app.category === selectedFilter) &&
    (!query || `${app.name} ${app.description}`.toLocaleLowerCase("pt-BR").includes(query))
  );
  grid.innerHTML = visible.map((app) => `
    <article class="tool-card">
      <div>
        <div class="tool-card__top"><div class="tool-identity"><img class="tool-identity__icon" src="${escapeHtml(app.icon)}" alt=""><span class="tool-identity__copy"><strong><b>Class</b><i>${escapeHtml(app.name.replace(/^Class/, ""))}</i></strong><small>${escapeHtml(app.subtitle)}</small></span></div><span class="status ${escapeHtml(app.status)}">${escapeHtml(statusLabels[app.status] || app.status)}</span></div>
        <p>${escapeHtml(app.description)}</p>
        <div class="tool-card__resources"><span class="app-version" title="${app.versionAutomatic ? "Versão consultada automaticamente na aplicação" : "Última versão conhecida no catálogo"}">v${escapeHtml(app.version)}</span>${app.manualUrl ? `<a class="manual-link" href="${escapeHtml(app.manualUrl)}" target="_blank" rel="noreferrer">Manual ↗</a>` : `<span class="manual-link is-pending">Manual em preparação</span>`}</div>
      </div>
      <div class="tool-card__footer"><span class="category">${escapeHtml(categoryLabels[app.category] || app.category)}</span>${renderAction(app)}</div>
    </article>`).join("");
  empty.classList.toggle("hidden", visible.length > 0);
}

function renderAction(app) {
  if (app.launchUrl && /^https:\/\//.test(app.launchUrl)) {
    const capability = app.slug === "classpuente" ? "activity.configure" : app.slug === "classatrium" ? "portal.read" : "app.launch";
    return `<button class="card-action" type="button" data-authorized-launch="${escapeHtml(app.slug)}" data-launch-capability="${capability}">Abrir ferramenta ↗</button>`;
  }
  return `<span class="card-action">${app.status === "available" ? "Acesso autorizado" : "Acesso piloto"}</span>`;
}

grid.addEventListener("click", async (event) => {
  const trigger = event.target.closest("[data-authorized-launch]");
  if (!trigger) return;
  trigger.disabled = true;
  const popup = globalThis.open("about:blank", "_blank");
  try {
    const decision = await createClassClavisClient().authorizeLaunch(trigger.dataset.authorizedLaunch, trigger.dataset.launchCapability || "app.launch");
    const target = authorizedApplicationUrl(decision.launchUrl, decision.apiBase, decision.grantToken);
    if (popup) { popup.opener = null; popup.location.replace(target); }
    else globalThis.location.href = target;
  } catch {
    popup?.close();
    trigger.textContent = "Autorização indisponível";
  } finally {
    trigger.disabled = false;
  }
});

function renderIdentity(portal) {
  const live = portal.mode === "licensed-homologation";
  authorized = live;
  document.querySelector("#enter-atrium").disabled = !live;
  document.querySelector("#mode-label").textContent = live ? "Homologação · acesso pelo ClassClavis" : "Homologação · dados demonstrativos";
  document.querySelector("#identity-kind").textContent = live ? "IDENTIDADE AUTORIZADA PELO CLASSCLAVIS" : "IDENTIDADE DE DEMONSTRAÇÃO";
  document.querySelectorAll("[data-user-name]").forEach((element) => { element.textContent = portal.user.displayName; });
  document.querySelector("#profile-role").textContent = portal.user.role;
  document.querySelector("#identity-context").textContent = [portal.user.institutionName, portal.user.campusName].filter(Boolean).join(" · ") || portal.user.role;
  document.querySelector(".avatar").textContent = portal.user.displayName.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
  const sessionContext = document.querySelector("#session-context");
  const disconnect = document.querySelector("#disconnect-clavis");
  if (live && (portal.connectionPermanent || portal.user.role === "Proprietário" || portal.user.role === "owner")) preservePermanentOwnerConnection();
  document.querySelector("#user-access-form").classList.toggle("hidden", live);
  if (live && portal.connectionExpiresAt) {
    sessionContext.textContent = portal.connectionPermanent
      ? "Proprietário · acesso global permanente"
      : `Sessão desta aba até ${new Date(portal.connectionExpiresAt).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`;
    disconnect.classList.remove("hidden");
  }
}

document.querySelector("#user-access-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const error = document.querySelector("#user-access-error");
  const submit = event.currentTarget.querySelector("button");
  error.textContent = "";
  submit.disabled = true;
  try {
    await connectWithAccessCode(document.querySelector("#user-access-code").value);
    const portal = await createClassClavisClient().getPortal();
    applications = portal.applications;
    renderIdentity(portal);
    render();
    setAtriumView("tools");
  } catch (failure) {
    error.textContent = failure.message === "invalid_or_expired_access" ? "Código inválido, revogado ou expirado." : "Não foi possível validar o acesso agora.";
  } finally {
    submit.disabled = false;
  }
});

document.querySelector("#disconnect-clavis").addEventListener("click", () => {
  clearClassClavisConnection();
  globalThis.location.reload();
});

document.querySelectorAll("#filters button").forEach((button) => button.addEventListener("click", () => {
  selectedFilter = button.dataset.filter;
  document.querySelectorAll("#filters button").forEach((item) => item.classList.toggle("active", item === button));
  render();
}));
search.addEventListener("input", render);

async function refreshApplicationVersions() {
  if (!authorized) return;
  try {
    const portal = await createClassClavisClient().getPortal();
    applications = portal.applications;
    render();
  } catch {
    // Mantém os cards atuais; o controle de sessão continua no fluxo principal.
  }
}

globalThis.setInterval(refreshApplicationVersions, VERSION_REFRESH_MS);

try {
  importClassClavisConnection();
  const portal = await createClassClavisClient().getPortal();
  applications = portal.applications;
  renderIdentity(portal);
  render();
} catch (error) {
  authorized = false;
  applications = [];
  document.querySelector("#enter-atrium").disabled = true;
  document.querySelector("#identity-kind").textContent = "ACESSO PROTEGIDO PELO CLASSCLAVIS";
  document.querySelector("#session-context").textContent = "Informe sua credencial pessoal emitida pelo ClassClavis.";
  document.querySelector("#mode-label").textContent = "Acesso protegido";
  document.querySelectorAll("[data-user-name]").forEach((element) => { element.textContent = "Acesso não identificado"; });
  document.querySelector("#profile-role").textContent = "Sem sessão";
  document.querySelector("#identity-context").textContent = "Nenhuma ferramenta liberada";
  const expired = error?.message === "classclavis_grant_expired";
  grid.innerHTML = `<p class="empty">${expired ? "A sessão técnica do portal terminou. Informe novamente a mesma credencial pessoal do ClassClavis; a credencial permanente não mudou." : "Acesso necessário. Nenhuma ferramenta é exibida sem autorização válida do ClassClavis."}</p>`;
}
