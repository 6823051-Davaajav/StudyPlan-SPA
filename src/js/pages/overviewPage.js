import {t} from "../i18n/i18n.js";
import {stats,filterTasks} from "../services/taskService.js";
import {taskRows} from "../components/ui.js";
export function overviewPage(tasks){const s=stats(tasks);return `<div class="page-heading"><div><h1>${t("welcome")}</h1><p>${t("subtitle")}</p></div><a class="button" href="#/tasks">+ ${t("add")}</a></div><div class="metrics">${["all","done","pending"].map((k,i)=>`<article class="metric"><span>${t(k)}</span><b>${[s.total,s.done,s.pending][i]}</b></article>`).join("")}<article class="metric"><span>${t("progress")}</span><b>${s.percent}%</b><progress value="${s.percent}" max="100"></progress></article></div><section class="panel"><h2>${t("next")}</h2>${taskRows(filterTasks(tasks,{status:"pending"}).slice(0,5),false)}</section>`;}
