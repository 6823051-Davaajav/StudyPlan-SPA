import { t } from "../i18n/i18n.js";

export const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[c]
  );

export function nav(route) {
  return [
    "overview",
    "tasks",
    "courses",
    "resources",
    "planner",
    "guides",
    "feedback",
    "about"
  ]
    .map(
      (k) => `
        <a href="#/${k}"
           class="${route === k ? "active" : ""}"
           ${route === k ? 'aria-current="page"' : ""}>
          ${t(k)}
        </a>
      `
    )
    .join("");
}

export function shell(route) {
  return `
    <header>
      <div class="topbar">
        <a class="brand" href="#/overview">
          <span class="mark">SP</span> StudyPlan
        </a>

        <nav aria-label="Navigation">
          ${nav(route)}
        </nav>

        <button id="language" class="secondary">
          ${t("language")}
        </button>
      </div>
    </header>

    <main class="container">
      <div class="profile">
        <div>
          <span class="label">
            ${t("student")} · ${t("demo")}
          </span>
          <strong>Т. Даваажав · 6823051</strong>
          <span class="label">
            GitHub: 6823051-Davaajav (demo)
          </span>
        </div>
      </div>

      <section id="app"></section>
    </main>

    <footer>
      <div>StudyPlan SPA · 6823051</div>
      <div>HTML · CSS · JavaScript</div>
    </footer>
  `;
}

export function taskRows(tasks, actions = true) {
  if (!tasks.length) {
    return `<p class="empty">${t("empty")}</p>`;
  }

  return `
    <div class="task-list">
      ${tasks.map((x) => `
        <article class="task">
          <div class="task-main">
            <span class="status ${x.done ? "checked" : ""}">
              ${x.done ? "✓" : "○"}
            </span>

            <div>
              <strong>${esc(x.title)}</strong>
              <div class="muted">
                ${t(x.course)} · ${esc(x.due)}
              </div>
            </div>
          </div>

          <span class="pill ${esc(x.priority)}">
            ${t(x.priority)}
          </span>

          ${actions ? `
            <div class="actions">
              <button class="secondary"
                      data-toggle="${esc(x.id)}">
                ${t(x.done ? "reopen" : "complete")}
              </button>

              <button class="danger"
                      data-delete="${esc(x.id)}">
                ${t("delete")}
              </button>
            </div>
          ` : ""}
        </article>
      `).join("")}
    </div>
  `;
}