import { t, lang } from "../i18n/i18n.js";
import { esc } from "./ui.js";
import { selectionHash } from "../services/planningService.js";

export function courseDialog() {
  return `<dialog id="courseDialog" class="course-dialog" aria-labelledby="dialogTitle">
        <div class="dialog-heading"><h2 id="dialogTitle"></h2>
        <button class="secondary" id="closeCourse" type="button" aria-label="${t("close")}">×</button></div>
        <p class="muted">${t("courseSelectIntro")}</p>
        <form id="courseSelection"><div id="courseChoices"></div>
        <p class="muted" id="courseSelected" role="status"></p>
        <div class="dialog-actions"><button type="button" class="secondary" data-go="resources">${t("viewSelected")}</button>
        <button type="button" data-go="planner">${t("planSelected")}</button></div></form></dialog>`;
}

export function bindCourseDialog(resources) {
  const dialog = document.getElementById("courseDialog");
  const form = document.getElementById("courseSelection");
  const selected = () => new FormData(form).getAll("resource");
  const refresh = () => {
    const count = selected().length;
    document.getElementById("courseSelected").textContent =
      t("selectedCount") + ": " + count;
    dialog
      .querySelectorAll("[data-go]")
      .forEach((button) => (button.disabled = !count));
  };
  document.querySelectorAll("[data-course]").forEach((button) =>
    button.addEventListener("click", () => {
      const course = button.dataset.course;
      document.getElementById("dialogTitle").textContent = t(course);
      document.getElementById("courseChoices").innerHTML = resources
        .filter((item) => item.course === course)
        .map(
          (item) =>
            `<label class="choice"><input name="resource" type="checkbox" value="${esc(item.id)}" checked><span>${esc(item.title[lang()])}</span><strong>${item.minutes} ${t("minutes")}</strong></label>`,
        )
        .join("");
      refresh();
      dialog.showModal();
    }),
  );
  form.addEventListener("change", refresh);
  document.getElementById("closeCourse").onclick = () => dialog.close();
  dialog.querySelectorAll("[data-go]").forEach(
    (button) =>
      (button.onclick = () => {
        const ids = selected();
        if (ids.length) {
          dialog.close();
          location.hash = selectionHash(button.dataset.go, ids);
        }
      }),
  );
}
