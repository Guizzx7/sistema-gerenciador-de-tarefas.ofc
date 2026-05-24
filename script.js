let currentFilter = "all";

document.addEventListener("DOMContentLoaded", () => {

loadTasks();

updateStats();

});

function addTask(){

const text =
document.getElementById("taskInput").value.trim();

if(!text) return;

const tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

const task = {

id:Date.now(),

text:text,

category:
document.getElementById("category").value,

time:
document.getElementById("taskTime").value,

priority:
document.getElementById("priority").value,

done:false

};

tasks.push(task);

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

document.getElementById("taskInput").value="";

loadTasks();

updateStats();

showToast("Tarefa adicionada");

}function loadTasks(){

const taskList =
document.getElementById("taskList");

taskList.innerHTML="";

let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

if(currentFilter==="active"){
tasks =
tasks.filter(t=>!t.done);
}

if(currentFilter==="completed"){
tasks =
tasks.filter(t=>t.done);
}

tasks.forEach(task=>{

const li =
document.createElement("li");

li.classList.add(
`priority-${task.priority}`
);

if(task.done){
li.classList.add("done");
}

li.innerHTML=
`
<div class="task-info">

<h3>${task.text}</h3>

<p>
${task.category}
•
${task.time}
</p>

</div>

<div class="task-actions">

<button onclick="toggleTask(${task.id})">
✓
</button>

<button onclick="deleteTask(${task.id})">
🗑
</button>

</div>
`;

taskList.appendChild(li);

});

}function toggleTask(id){

const tasks =
JSON.parse(localStorage.getItem("tasks"));

const task =
tasks.find(t=>t.id===id);

task.done=!task.done;

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

loadTasks();

updateStats();

}

function deleteTask(id){

let tasks =
JSON.parse(localStorage.getItem("tasks"));

tasks =
tasks.filter(t=>t.id!==id);

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

loadTasks();

updateStats();

}

function clearCompleted(){

let tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

tasks =
tasks.filter(t=>!t.done);

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

loadTasks();

updateStats();

}

function filterTasks(filter){

currentFilter=filter;

loadTasks();

}

function searchTasks(){

const search =
document
.getElementById("searchTask")
.value
.toLowerCase();

document
.querySelectorAll("li")
.forEach(item=>{

item.style.display =
item.textContent
.toLowerCase()
.includes(search)
?
"flex"
:
"none";

});

}

function updateStats(){

const tasks =
JSON.parse(localStorage.getItem("tasks"))
|| [];

const total =
tasks.length;

const completed =
tasks.filter(
t=>t.done
).length;

const pending =
total-completed;

document.getElementById(
"totalTasks"
).textContent=total;

document.getElementById(
"completedTasks"
).textContent=completed;

document.getElementById(
"pendingTasks"
).textContent=pending;

const progress =
total
?
(completed/total)*100
:
0;

document.getElementById(
"progressBar"
).style.width=
progress+"%";

}

function showToast(msg){

const toast =
document.getElementById("toast");

toast.textContent=msg;

toast.style.opacity=1;

setTimeout(()=>{

toast.style.opacity=0;

},2000);

}

document
.getElementById("themeToggle")
.addEventListener(
"click",
()=>{

document.body
.classList.toggle("dark");

}
);