import { selectResources } from "../services/planningService.js";
import { t, lang } from "../i18n/i18n.js";
import { esc } from "../components/ui.js";
import { courses } from "../services/taskService.js";
import { filterResources } from "../services/resourceService.js";

function options(values) {
    return values.map(id => `<option value="${id}">${t(id)}</option>`).join("");
}

export function resourceCards(items) {
    if (!items.length) return `<p class="empty">${t("noResources")}</p>`;
    return items.map(item => `<article class="panel resource-card">
        <span class="pill low">${t(item.type)}</span>
        <h2>${esc(item.title[lang()])}</h2>
        <p class="muted">${esc(item.desc[lang()])}</p>
        <div class="resource-meta"><span>${t(item.course)}</span><strong>${item.minutes} ${t("minutes")}</strong></div>
    </article>`).join("");
}

export function resourcesPage(tasks, filters, state) {
    return `<div class="page-heading"><div><h1>${t("resources")}</h1><p>${t("resourcesIntro")}</p></div></div>
        <section class="panel resource-filters">
            <div class="filters">
                <input id="resourceQuery" placeholder="${t("searchResource")}" aria-label="${t("searchResource")}">
                <select id="resourceCourse" aria-label="${t("course")}"><option value="all">${t("allCourses")}</option>${options(courses)}</select>
                <select id="resourceType" aria-label="${t("resourceType")}"><option value="all">${t("allStatus")}</option>${options(["guide", "practice"])}</select>
            </div>
            ${state.selectedIds !== null ? `<div class="selection-notice">${t("selectedOnly")} <a href="#/resources">${t("clear")}</a></div>` : ""}
            <span id="resourceCount" role="status" class="muted"></span>
        </section>
        <div id="resourceResults" class="resource-grid">${resourceCards(state.resources)}</div>`;
}

export function bindResources(state) {
    const update = () => {
        const items = filterResources(selectResources(state.resources,state.selectedIds),
            document.getElementById("resourceQuery").value,
            document.getElementById("resourceCourse").value,
            document.getElementById("resourceType").value);
        document.getElementById("resourceResults").innerHTML = resourceCards(items);
        document.getElementById("resourceCount").textContent = `${t("found")}: ${items.length}`;
    };
    document.getElementById("resourceQuery").addEventListener("input", update);
    document.getElementById("resourceCourse").addEventListener("change", update);
    document.getElementById("resourceType").addEventListener("change", update);
    update();
}
