import { createClassClavisClient } from "./classclavis-client.js";

const categoryLabels = { authoring: "Autoria", learning: "Aprendizagem", management: "Gestão", reports: "Relatórios" };
const statusLabels = { available: "Disponível", pilot: "Piloto", planned: "Em preparação" };
const grid = document.querySelector("#tools-grid");
const empty = document.querySelector("#empty-tools");
const search = document.querySelector("#tool-search");
let applications = [];
let selectedFilter = "all";

function render() {
  const query = search.value.trim().toLocaleLowerCase("pt-BR");
  const visible = applications.filter((app) =>
    (selectedFilter === "all" || app.category === selectedFilter) &&
    (!query || `${app.name} ${app.description}`.toLocaleLowerCase("pt-BR").includes(query))
  );
  grid.innerHTML = visible.map((app) => `
    <article class="tool-card">
      <div>
        <div class="tool-card__top"><span class="tool-mark" aria-hidden="true">${app.name.replace("Class", "").slice(0, 1)}</span><span class="status ${app.status}">${statusLabels[app.status]}</span></div>
        <h3>${app.name}</h3><p>${app.description}</p>
      </div>
      <div class="tool-card__footer"><span class="category">${categoryLabels[app.category]}</span><span class="card-action">${app.status === "available" ? "Acesso preparado →" : "Conhecer em breve"}</span></div>
    </article>`).join("");
  empty.classList.toggle("hidden", visible.length > 0);
}

document.querySelectorAll("#filters button").forEach((button) => button.addEventListener("click", () => {
  selectedFilter = button.dataset.filter;
  document.querySelectorAll("#filters button").forEach((item) => item.classList.toggle("active", item === button));
  render();
}));
search.addEventListener("input", render);

try {
  const portal = await createClassClavisClient().getPortal();
  applications = portal.applications;
  render();
} catch {
  grid.innerHTML = '<p class="empty">Não foi possível carregar o catálogo demonstrativo.</p>';
}
