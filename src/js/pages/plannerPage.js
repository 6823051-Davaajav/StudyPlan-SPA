import { t, lang } from "../i18n/i18n.js";
import { esc } from "../components/ui.js";
import { studyTime } from "../services/resourceService.js";

export function plannerPage(tasks, filters, state) {
  return `<div class="page-heading"><div><h1>${t("planner")}</h1><p>${t("plannerIntro")}</p></div></div>
    <div class="planner-grid">
        <section class="panel"><h2>${t("chooseMaterials")}</h2>
            <form id="plannerForm">
                ${state.resources.map((item) => `<label class="choice"><input type="checkbox" name="resource" value="${esc(item.id)}" checked><span>${esc(item.title[lang()])}</span><strong>${item.minutes} ${t("minutes")}</strong></label>`).join("")}
                <label>${t("days")}<input id="studyDays" type="number" value="5" min="1" max="365" step="1" required></label>
                <button type="submit">${t("calculate")}</button>
            </form>
        </section>
        <section class="panel"><h2>${t("planResult")}</h2><div id="plannerResult" aria-live="polite"></div></section>
    </div>`;
}

export function bindPlanner(state) {
  const form = document.getElementById("plannerForm");
  const result = document.getElementById("plannerResult");
  function calculate() {
    if (!form.reportValidity()) return;
    const ids = new FormData(form).getAll("resource");
    const selected = state.resources.filter((item) => ids.includes(item.id));
    const data = studyTime(
      selected,
      Number(document.getElementById("studyDays").value),
    );
    const metrics = [
      ["selectedCount", data.count],
      ["totalMinutes", data.total],
      ["totalHours", data.hours.toFixed(2)],
      ["dailyMinutes", data.daily],
    ];
    result.innerHTML = `<div class="plan-metrics">${metrics.map(([key, value]) => `<div class="metric"><span>${t(key)}</span><b>${value}</b></div>`).join("")}</div>
            <p class="muted">${t("planNote")}</p>`;
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    calculate();
  });
  calculate();
}
