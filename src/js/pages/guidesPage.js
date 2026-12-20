import { t, lang } from "../i18n/i18n.js";
const guides = [
  {
    mn: "Долоо хоногийн төлөвлөгөө",
    en: "Weekly plan",
    mnSteps: [
      "Даалгаврын жагсаалтыг шалгана.",
      "Хугацаа, ач холбогдлоор эрэмбэлнэ.",
      "Өдөр бүрийн хийх ажлыг хуваарилна.",
    ],
    enSteps: [
      "Review your task list.",
      "Prioritize by deadline and importance.",
      "Schedule work for each day.",
    ],
  },
  {
    mn: "Тестийн тайлан",
    en: "Test report",
    mnSteps: [
      "Тестийн оролт ба хүлээгдэх үр дүнг бэлтгэнэ.",
      "npm test командаар шалгана.",
      "Үр дүн, алдаа, дүгнэлтийг тэмдэглэнэ.",
    ],
    enSteps: [
      "Prepare inputs and expected results.",
      "Run npm test.",
      "Record results, errors and conclusions.",
    ],
  },
  {
    mn: "GitHub-д код байршуулах",
    en: "Publishing code on GitHub",
    mnSteps: [
      "git status командаар өөрчлөлт шалгана.",
      "git add болон git commit ажиллуулна.",
      "git push хийж repository холбоосыг шалгана.",
    ],
    enSteps: [
      "Review changes with git status.",
      "Run git add and git commit.",
      "Push and check your repository link.",
    ],
  },
];
export function guidesPage() {
  return `<div class="page-heading"><div><h1>${t("guides")}</h1><p>${t("guidesIntro")}</p></div></div>
        <div class="guide-grid">${guides
          .map(
            (
              g,
              index,
            ) => `<article class="panel guide-card"><span class="guide-mark">${["▤", "✓", "↗"][index]}</span>
        <h2>${g[lang()]}</h2><details><summary>${t("readGuide")}</summary><ol>${g[lang() + "Steps"].map((step) => `<li>${step}</li>`).join("")}</ol></details></article>`,
          )
          .join("")}</div>`;
}
