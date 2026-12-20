import {t,lang} from "../i18n/i18n.js";
import {esc} from "../components/ui.js";
import {courses} from "../services/taskService.js";
import {filterResources} from "../services/resourceService.js";
import {buildPlan,selectResources} from "../services/planningService.js";

export function plannerPage(tasks,filters,state) {
    return `<div class="page-heading"><div><h1>${t("planner")}</h1><p>${t("advancedIntro")}</p></div></div>
    <div class="planner-grid">
      <section class="panel"><h2>${t("chooseMaterials")}</h2>
        <div class="filters"><input id="plannerSearch" placeholder="${t("searchResource")}" aria-label="${t("searchResource")}">
        <select id="plannerCourse" aria-label="${t("course")}"><option value="all">${t("allCourses")}</option>${courses.map(c=>`<option value="${c}">${t(c)}</option>`).join("")}</select></div>
        <div id="plannerChoices"></div>
        <div class="dialog-actions"><button id="selectVisible" class="secondary" type="button">${t("selectVisible")}</button><button id="clearSelection" class="secondary" type="button">${t("clear")}</button></div>
        <form id="plannerForm" class="plan-form">
          <label>${t("days")}<input id="studyDays" type="number" value="5" min="1" max="365" step="1" required></label>
          <label>${t("dailyBudget")}<input id="dailyBudget" type="number" value="60" min="1" max="1440" step="1" required></label>
          <button type="submit">${t("calculate")}</button>
        </form>
      </section>
      <section class="panel"><h2>${t("planResult")}</h2><div id="plannerResult" aria-live="polite"></div></section>
    </div>`;
}

export function bindPlanner(state) {
    const form = document.getElementById("plannerForm");
    const result = document.getElementById("plannerResult");
    const selected = new Map(selectResources(state.resources,state.selectedIds).map(item=>[item.id,1]));
    const search=document.getElementById("plannerSearch");
    const course=document.getElementById("plannerCourse");
    const list=document.getElementById("plannerChoices");
    const visible=()=>filterResources(state.resources,search.value,course.value);
    function renderChoices(){
        list.innerHTML=visible().map(item=>`<div class="planner-choice">
          <label class="choice"><input type="checkbox" data-pick="${esc(item.id)}" ${selected.has(item.id)?"checked":""}><span>${esc(item.title[lang()])}</span><strong>${item.minutes} ${t("minutes")}</strong></label>
          <label class="session-label">${t("sessions")} <select data-session="${esc(item.id)}" ${selected.has(item.id)?"":"disabled"}>${Array.from({length:10},(_,i)=>`<option value="${i+1}" ${selected.get(item.id)===i+1?"selected":""}>${i+1}</option>`).join("")}</select></label></div>`).join("") || `<p class="empty">${t("noResources")}</p>`;
    }
    function calculate(){
        if(!form.checkValidity()){result.textContent=t("invalidPlan");return;}
        const items=state.resources.filter(item=>selected.has(item.id)).map(item=>({...item,sessions:selected.get(item.id)}));
        const data=buildPlan(items,Number(document.getElementById("studyDays").value),Number(document.getElementById("dailyBudget").value));
        const metrics=[["selectedCount",data.count],["totalMinutes",data.total],["totalHours",data.hours.toFixed(2)],["dailyMinutes",data.daily]];
        result.innerHTML=`<div class="plan-metrics">${metrics.map(([key,value])=>`<div class="metric"><span>${t(key)}</span><b>${value}</b></div>`).join("")}</div>
        <div class="budget ${data.difference>=0?"budget-ok":"budget-over"}"><strong>${t(data.difference>=0?"spareTime":"overBudget")}: ${Math.abs(data.difference)} ${t("minutes")}</strong><p>${t("capacity")}: ${data.capacity} ${t("minutes")} · ${t("requiredDays")}: ${data.requiredDays}</p></div>
        <h3>${t("courseBreakdown")}</h3><div class="breakdown">${Object.entries(data.byCourse).map(([c,m])=>`<div><span>${t(c)}</span><strong>${m} ${t("minutes")}</strong><progress value="${m}" max="${data.total||1}"></progress></div>`).join("")||`<p class="muted">${t("noResources")}</p>`}</div><p class="muted">${t("planNote")}</p>`;
    }
    list.addEventListener("change",event=>{
        const target=event.target;
        if(target.dataset.pick){if(target.checked)selected.set(target.dataset.pick,1);else selected.delete(target.dataset.pick);renderChoices();}
        if(target.dataset.session)selected.set(target.dataset.session,Number(target.value));
        calculate();
    });
    search.addEventListener("input",renderChoices);
    course.addEventListener("change",renderChoices);
    document.getElementById("selectVisible").onclick=()=>{visible().forEach(item=>{if(!selected.has(item.id))selected.set(item.id,1);});renderChoices();calculate();};
    document.getElementById("clearSelection").onclick=()=>{selected.clear();renderChoices();calculate();};
    form.addEventListener("submit",event=>{event.preventDefault();calculate();});
    renderChoices();calculate();
}
