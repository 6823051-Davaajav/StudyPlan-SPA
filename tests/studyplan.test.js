import test from "node:test";import assert from "node:assert/strict";import {stats,filterTasks,validateTask} from "../src/js/services/taskService.js";import {parseRoute} from "../src/js/router.js";import {readFileSync} from "node:fs";
const tasks=JSON.parse(readFileSync(new URL("../src/data/tasks.json",import.meta.url)));
test("summary",()=>assert.deepEqual(stats(tasks),{total:5,done:2,pending:3,percent:40}));
test("search",()=>assert.equal(filterTasks(tasks,{query:"SPA"}).length,1));
test("status",()=>assert.equal(filterTasks(tasks,{status:"done"}).length,2));
test("course",()=>assert.equal(filterTasks(tasks,{course:"web"}).length,2));
test("validation",()=>{assert.equal(validateTask(tasks[0]),true);assert.equal(validateTask({...tasks[0],title:" "}),false);});
test("route",()=>{assert.equal(parseRoute("#/tasks?course=web").path,"tasks");assert.equal(parseRoute("#/tasks?course=web").params.get("course"),"web");assert.equal(parseRoute("").path,"overview");});
