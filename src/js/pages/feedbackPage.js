import { t } from "../i18n/i18n.js";
export function feedbackPage(){
    return `<div class="page-heading"><div><h1>${t("feedback")}</h1><p>${t("feedbackIntro")}</p></div></div>
        <section class="panel feedback-panel"><form id="feedbackForm">
            <label>${t("name")}<input name="name" maxlength="80" required></label>
            <label>${t("email")}<input name="email" type="email" maxlength="120" required></label>
            <label>${t("message")}<textarea name="message" rows="5" maxlength="500" required></textarea></label>
            <button>${t("saveFeedback")}</button>
        </form><p id="feedbackStatus" role="status" class="feedback-status"></p>
        <p class="muted">${t("localNote")}</p></section>`;
}
export function bindFeedback(){
    document.getElementById("feedbackForm").addEventListener("submit", event=>{
        event.preventDefault();
        const status=document.getElementById("feedbackStatus");
        const data=Object.fromEntries(new FormData(event.target));
        if(!data.name.trim() || !data.message.trim()) {status.textContent=t("invalidFeedback");return;}
        try {
            localStorage.setItem("studyplan-feedback",JSON.stringify({...data,savedAt:new Date().toISOString()}));
            event.target.reset();
            status.textContent=t("feedbackSaved");
        } catch {status.textContent=t("storageError");}
    });
}
