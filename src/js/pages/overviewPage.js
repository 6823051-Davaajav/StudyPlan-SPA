import { t } from "../i18n/i18n.js";
import { stats, filterTasks, courses } from "../services/taskService.js";
import { taskRows } from "../components/ui.js";
import { courseDialog } from "../components/courseDialog.js";

export function overviewPage(tasks, filters, state) {
  const s = stats(tasks);
  return `<div class="page-heading"><div><h1>${t("welcome")}</h1><p>${t("subtitle")}</p></div><a class="button" href="#/tasks">+ ${t("add")}</a></div>
    <div class="metrics">${["all", "done", "pending"].map((k, i) => `<article class="metric"><span>${t(k)}</span><b>${[s.total, s.done, s.pending][i]}</b></article>`)
    .join("")}<article class="metric"><span>${t("progress")}</span><b>${s.percent}%</b><progress value="${s.percent}" max="100"></progress></article></div>
    <section class="panel course-overview"><h2>${t("courseMap")}</h2><p class="muted">${t("courseSelectIntro")}</p>
        <div class="course-map">${courses
          .map((course, i) => {
            const items = state.resources.filter(
              (item) => item.course === course,
            );
            const count = stats(tasks.filter((item) => item.course === course));
            return `<button class="course-tile" data-course="${course}"><span class="course-icon">${["WEB", "QA", "DB", "PM"][i]}</span><strong>${t(course)}
            </strong><span class="muted">${items.length} ${t("materialUnit")} · ${items.reduce((sum, item) => sum + item.minutes, 0)} ${t("minutes")}
            </span><progress value="${count.percent}" max="100"></progress><span class="tile-link">${t("chooseMaterials")} →</span></button>`;
          })
          .join("")}</div></section>
    <section class="panel"><h2>${t("next")}</h2>${taskRows(filterTasks(tasks, { status: "pending" }).slice(0, 5), false)}</section>${courseDialog()}`;
}
