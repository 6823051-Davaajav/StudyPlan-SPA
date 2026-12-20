import { studyTime } from "./resourceService.js";

// A missing selection (null) means all resources; an empty list means none.
export function selectionFromParams(params) {
    return params.has("ids") ? [...new Set(params.get("ids").split(",").filter(Boolean))] : null;
}

export function selectResources(resources, ids) {
    return ids === null ? resources : resources.filter(item => ids.includes(item.id));
}

export function selectionHash(route, ids) {
    if (!["resources", "planner"].includes(route)) throw new RangeError("Unknown route");
    return "#/" + route + "?" + new URLSearchParams({ids: ids.join(",")});
}

// Calculate the study workload, allowing repeated review and a daily time budget.
export function buildPlan(items, days, budget) {
    if (!Number.isInteger(budget) || budget < 1 || budget > 1440)
        throw new RangeError("Invalid daily budget");
    const expanded = items.map(item => {
        if (!Number.isInteger(item.sessions) || item.sessions < 1 || item.sessions > 10)
            throw new RangeError("Invalid sessions");
        if (!Number.isFinite(item.minutes) || item.minutes < 0)
            throw new RangeError("Invalid minutes");
        return {...item, minutes: item.minutes * item.sessions};
    });
    const base = studyTime(expanded, days);
    const byCourse = {};
    for (const item of expanded) {
        byCourse[item.course] = (byCourse[item.course] || 0) + item.minutes;
    }
    const capacity = days * budget;
    return {...base, byCourse, capacity, difference: capacity - base.total,
        requiredDays: Math.ceil(base.total / budget)};
}
