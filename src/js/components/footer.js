import { t } from "../i18n/i18n.js";

export function footer() {
  return `<footer class="site-footer"><div class="footer-inner">
      <div><a class="brand" href="#/overview"><span class="mark">SP</span> StudyPlan</a><p>${t("footerIntro")}</p></div>
      <div><h3>${t("quickLinks")}</h3><a href="#/tasks">${t("tasks")}</a><a href="#/resources">${t("resources")}</a><a href="#/planner">${t("planner")}</a></div>
      <div><h3>${t("helpLinks")}</h3><a href="#/guides">${t("guides")}</a><a href="#/feedback">${t("feedback")}</a><a href="#/about">${t("about")}</a></div>
      <div><h3>${t("project")}</h3><p>HTML · CSS · JavaScript</p><a href="https://github.com/6823051-Davaajav/StudyPlan-SPA" 
      target="_blank" rel="noopener noreferrer">GitHub ↗</a></div>
      </div><div class="footer-bottom">StudyPlan SPA — 2.13</div></footer>`;
}
