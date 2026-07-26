const API="http://localhost:5000/tasks";

async function loadTasks(){
const res=await fetch(API);
const data=await res.json();

const list=document.getElementById("taskList");
list.innerHTML="";

data.forEach(task=>{
const li=document.createElement("li");

li.innerHTML=`
<span class="${task.completed?"done":""}">
${task.title}
</span>

<div>
<button onclick="completeTask(${task.id})">✔</button>
<button onclick="deleteTask(${task.id})">❌</button>
</div>
`;

list.appendChild(li);
});
}

async function addTask(){
const title=document.getElementById("taskInput").value;

await fetch(API,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({title})
});

document.getElementById("taskInput").value="";
loadTasks();
}

async function completeTask(id){
await fetch(API+"/"+id,{
method:"PUT"
});
loadTasks();
}

async function deleteTask(id){
await fetch(API+"/"+id,{
method:"DELETE"
});
loadTasks();
}

loadTasks();