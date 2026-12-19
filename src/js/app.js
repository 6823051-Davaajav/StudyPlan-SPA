import { initRouter, parseRoute } from "./router.js";
import { routes } from "./routes.js";
import { shell, taskRows } from "./components/ui.js";
import { t, lang, toggleLanguage } from "./i18n/i18n.js";

import {
    loadTasks,
    saveTasks,
    validateTask,
    filterTasks
} from "./services/taskService.js";

let tasks = [];

const filters = {
    query: "",
    status: "all",
    course: "all"
};

const root = document.getElementById("shell");

// Хуудсыг дүрслэх
function render() {
    const { path, params } = parseRoute(location.hash);

    if (params.has("course")) {
        filters.course = params.get("course");
    }

    root.innerHTML = shell(path);
    document.documentElement.lang = lang();

    const app = document.getElementById("app");

    if (Object.hasOwn(routes, path)) {
        app.innerHTML = routes[path](tasks, filters);
    } else {
        app.innerHTML = `
            <section class="panel">
                <h1>${t("notFound")}</h1>
                <a class="button" href="#/overview">
                    ${t("back")}
                </a>
            </section>
        `;
    }

    // Хэл солих
    root.querySelector("#language").onclick = () => {
        toggleLanguage();
        render();
    };

    if (path !== "tasks") return;

    // Хайлтын үр дүнг шинэчлэх
    const update = () => {
        document.getElementById("results").innerHTML =
            taskRows(filterTasks(tasks, filters));
    };

    // Хайлт болон шүүлт
    for (const id of ["query", "status", "course"]) {
        const el = document.getElementById(id);

        el.value = filters[id];

        el.addEventListener(
            id === "query" ? "input" : "change",
            () => {
                filters[id] = el.value;
                update();
            }
        );
    }

    // Өгөгдөл хадгалах
    function commit(next) {
        try {
            saveTasks(next);
            tasks = next;
            update();

            return true;
        } catch {
            alert(t("storageError"));
            return false;
        }
    }

    // Шинэ даалгавар нэмэх
    document.getElementById("taskForm").onsubmit = (e) => {
        e.preventDefault();

        const data = Object.fromEntries(
            new FormData(e.target)
        );

        if (!validateTask(data)) return;

        const newTask = {
            ...data,
            id: crypto.randomUUID(),
            done: false
        };

        if (commit([...tasks, newTask])) {
            e.target.reset();

            filters.query = "";
            filters.status = "all";
            filters.course = "all";

            if (params.has("course")) {
                location.hash = "#/tasks";
            }

            render();
        }
    };

    // Даалгавар дуусгах болон устгах
    app.onclick = (e) => {
        const button = e.target.closest(
            "[data-toggle],[data-delete]"
        );

        if (!button) return;

        if (button.dataset.toggle) {
            commit(
                tasks.map((x) =>
                    x.id === button.dataset.toggle
                        ? { ...x, done: !x.done }
                        : x
                )
            );
        }

        if (button.dataset.delete) {
            commit(
                tasks.filter(
                    (x) => x.id !== button.dataset.delete
                )
            );
        }
    };
}

// Системийг эхлүүлэх
root.textContent = t("loading");

try {
    tasks = await loadTasks();
    initRouter(render);
} catch {
    root.textContent = t("error");
}