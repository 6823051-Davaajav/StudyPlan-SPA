export async function loadResources() {
    const response = await fetch("./data/resources.json");
    if (!response.ok) throw new Error("Resource loading failed");
    return response.json();
}

export function filterResources(resources, query = "", course = "all", type = "all") {
    const q = query.trim().toLowerCase();
    return resources.filter(item => {
        const text = [...Object.values(item.title), ...Object.values(item.desc)].join(" ").toLowerCase();
        return text.includes(q) &&
            (course === "all" || item.course === course) &&
            (type === "all" || item.type === type);
    });
}

export function studyTime(items, days) {
    if (!Number.isInteger(days) || days < 1 || days > 365) {
        throw new RangeError("Invalid number of days");
    }
    const total = items.reduce((sum, item) => {
        if (!Number.isFinite(item.minutes) || item.minutes < 0) throw new RangeError("Invalid minutes");
        return sum + item.minutes;
    }, 0);
    return { total, hours: total / 60, daily: Math.ceil(total / days), count: items.length };
}
