import {overviewPage} from "./pages/overviewPage.js";
import {tasksPage} from "./pages/tasksPage.js";
import {coursesPage} from "./pages/coursesPage.js";
import {aboutPage} from "./pages/aboutPage.js";
export const routes={overview:overviewPage,tasks:tasksPage,courses:coursesPage,about:aboutPage};

import { resourcesPage } from "./pages/resourcesPage.js";
import { plannerPage } from "./pages/plannerPage.js";
import { guidesPage } from "./pages/guidesPage.js";
import { feedbackPage } from "./pages/feedbackPage.js";
Object.assign(routes, {
    resources: resourcesPage, planner: plannerPage,
    guides: guidesPage, feedback: feedbackPage
});
