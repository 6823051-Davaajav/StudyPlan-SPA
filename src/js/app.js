import { loadResources } from "./services/resourceService.js";
import { bindResources } from "./pages/resourcesPage.js";
import { bindPlanner } from "./pages/plannerPage.js";
import { bindFeedback } from "./pages/feedbackPage.js";
const state = { resources: [] };
import { initRouter, parseRoute } from "./router.js";
import { routes } from "./routes.js";
import { shell, taskRows } from "./components/ui.js";
import { t, lang, toggleLanguage } from "./i18n/i18n.js";
import {
  loadTasks,
  saveTasks,
  validateTask,
  filterTasks,
} from "./services/taskService.js";
let tasks = [];
const filters = { query: "", status: "all", course: "all" };
const root = document.getElementById("shell");
function render() {
  const { path, params } = parseRoute(location.hash);
  if (params.has("course")) filters.course = params.get("course");
  root.innerHTML = shell(path);
  document.documentElement.lang = lang();
  const app = document.getElementById("app");
  app.innerHTML = Object.hasOwn(routes, path)
    ? routes[path](tasks, filters, state)
    : `<section class="panel"><h1>${t("notFound")}</h1><a class="button" href="#/overview">${t("back")}</a></section>`;
  root.querySelector("#language").onclick = () => {
    toggleLanguage();
    render();
  };
  if (path === "resources") bindResources(state);
  if (path === "planner") bindPlanner(state);
  if (path === "feedback") bindFeedback();
  if (path !== "tasks") return;
  const update = () => {
    document.getElementById("results").innerHTML = taskRows(
      filterTasks(tasks, filters),
    );
  };
  for (const id of ["query", "status", "course"]) {
    const el = document.getElementById(id);
    el.value = filters[id];
    el.addEventListener(id === "query" ? "input" : "change", () => {
      filters[id] = el.value;
      update();
    });
  }
  function commit(next) {
    try {
      saveTasks(next);
      tasks = next;
      update();
      return true;
    } catch {
      alert(t("storageError"));
      return false;
    }
  }
  document.getElementById("taskForm").onsubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (!validateTask(data)) return;
    if (commit([...tasks, { ...data, id: crypto.randomUUID(), done: false }])) {
      e.target.reset();
      filters.query = "";
      filters.status = "all";
      filters.course = "all";
      if (params.has("course")) location.hash = "#/tasks";
      render();
    }
  };
  app.onclick = (e) => {
    const button = e.target.closest("[data-toggle],[data-delete]");
    if (!button) return;
    if (button.dataset.toggle)
      commit(
        tasks.map((x) =>
          x.id === button.dataset.toggle ? { ...x, done: !x.done } : x,
        ),
      );
    if (button.dataset.delete)
      commit(tasks.filter((x) => x.id !== button.dataset.delete));
  };
}
root.textContent = t("loading");
try {
  [tasks, state.resources] = await Promise.all([loadTasks(), loadResources()]);
  initRouter(render);
} catch {
  root.textContent = t("error");
}
