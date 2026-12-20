import { t, lang } from "../i18n/i18n.js";
const guides = [
  {
    id: "weekly",
    mn: "Долоо хоногийн төлөвлөгөө",
    en: "Weekly study plan",
    mnDesc: "Даалгавар, хичээлээ эрэмбэлж өдөр бүрийн төлөвлөгөө гаргах.",
    enDesc: "Prioritize assignments and plan learning each day.",
  },
  {
    id: "testing",
    mn: "Нэгж тест боловсруулах",
    en: "Writing unit tests",
    mnDesc: "Оролт, хүлээгдэх үр дүн, хилийн утга.",
    enDesc: "Inputs, expected results and boundary values.",
  },
  {
    id: "git",
    mn: "GitHub-д код байршуулах",
    en: "Publishing code on GitHub",
    mnDesc: "Branch үүсгэх, commit болон push хийх.",
    enDesc: "Create a branch, commit changes and push code.",
  },
  {
    id: "modules",
    mn: "JavaScript модуль",
    en: "JavaScript modules",
    mnDesc: "import/export, маршрутын бүтэц, JSON өгөгдөл.",
    enDesc: "Import/export, routing and JSON data.",
  },
];
export function guidesPage() {
  return `<div class="page-heading"><div><h1>${t("guides")}</h1><p>${t("pdfIntro")}</p></div></div>
    <div class="library-grid">${guides.map((g) => `<article class="panel book-card"><div class="book-cover cover-${g.id}
    "><span>StudyPlan</span><strong>${g[lang()]}</strong><small>PDF · MN / EN</small></div><h2>${g[lang()]}</h2><p class="muted">
    ${g[lang() + "Desc"]}</p><button data-pdf="${g.id}">${t("readPdf")}</button></article>`).join("")}</div>
    <dialog class="pdf-dialog" id="pdfDialog" aria-labelledby="pdfTitle"><div class="dialog-heading">
    <h2 id="pdfTitle"></h2><button id="closePdf" class="secondary" aria-label="${t("close")}">×</button></div>
    <iframe id="pdfFrame" title="${t("readPdf")}"></iframe><div class="dialog-actions"><a id="pdfLink" class="button secondary" target="_blank" rel="noopener">
    ${t("openNew")}</a></div></dialog>`;
}
export function bindGuides() {
  const dialog = document.getElementById("pdfDialog");
  const frame = document.getElementById("pdfFrame");
  document.querySelectorAll("[data-pdf]").forEach(
    (button) =>
      (button.onclick = () => {
        const guide = guides.find((g) => g.id === button.dataset.pdf);
        if (!guide) return;
        const url = "./books/" + guide.id + ".pdf";
        document.getElementById("pdfTitle").textContent = guide[lang()];
        document.getElementById("pdfLink").href = url;
        frame.src = url;
        dialog.showModal();
      }),
  );
  document.getElementById("closePdf").onclick = () => dialog.close();
  dialog.addEventListener("close", () => frame.removeAttribute("src"));
}
