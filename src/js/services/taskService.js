export const courses=["web","testing","db","pm"];
export function stats(tasks){const done=tasks.filter(x=>x.done).length;return {total:tasks.length,done,pending:tasks.length-done,percent:tasks.length?Math.round(done/tasks.length*100):0};}
export function filterTasks(tasks,{query="",status="all",course="all"}={}){
 const q=query.trim().toLowerCase();
 return tasks.filter(x=>x.title.toLowerCase().includes(q)&&(status==="all"||(status==="done"?x.done:!x.done))&&(course==="all"||course===x.course)).sort((a,b)=>a.due.localeCompare(b.due));
}
export function validateTask(task){return Boolean(task.title.trim()&&courses.includes(task.course)&&/^\d{4}-\d{2}-\d{2}$/.test(task.due)&&["high","medium","low"].includes(task.priority));}
export async function loadTasks(){
 const stored=localStorage.getItem("studyplan-tasks");
 if(stored){const data=JSON.parse(stored);if(Array.isArray(data))return data;}
 const response=await fetch("./data/tasks.json");if(!response.ok)throw Error("load");return response.json();
}
export const saveTasks=tasks=>localStorage.setItem("studyplan-tasks",JSON.stringify(tasks));
