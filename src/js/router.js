export function parseRoute(hash){const [path,query=""]=(hash||"#/overview").replace(/^#\/?/,"").split("?");return {path:path||"overview",params:new URLSearchParams(query)};}
export function initRouter(render){window.addEventListener("hashchange",render);render();}
