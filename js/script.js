const taskInput=document.getElementById("taskInput"); const
addTaskBtn=document.getElementById("addTaskBtn"); const
taskList=document.getElementById("taskList"); const
searchInput=document.getElementById("searchInput"); const
filterBtns=document.querySelectorAll(".filter-btn");

let tasks=JSON.parse(localStorage.getItem("tasks"))||[]; let
filter="all";

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks)); }

function updateStats(){
document.getElementById("totalTasks").textContent=tasks.length; const
completed=tasks.filter(t=>t.completed).length;
document.getElementById("completedTasks").textContent=completed;
document.getElementById("remainingTasks").textContent=tasks.length-completed;
}

function renderTasks(){ taskList.innerHTML=""; const
search=searchInput.value.toLowerCase();

    tasks.filter(task=>{
        const matches=task.text.toLowerCase().includes(search);
        const status=filter==="all"||(filter==="completed"&&task.completed)||(filter==="pending"&&!task.completed);
        return matches&&status;
    }).forEach(task=>{
        const li=document.createElement("li");
        if(task.completed) li.classList.add("completed");

        const text=document.createElement("span");
        text.textContent=task.text;

        const actions=document.createElement("div");
        actions.className="task-actions";

        const complete=document.createElement("button");
        complete.className="complete-btn";
        complete.innerHTML='<i class="fa-solid fa-check"></i>';
        complete.onclick=()=>{
            task.completed=!task.completed;
            saveTasks();
            renderTasks();
        };

        const edit=document.createElement("button");
        edit.className="edit-btn";
        edit.innerHTML='<i class="fa-solid fa-pen"></i>';
        edit.onclick=()=>{
            const updated=prompt("Edit Task",task.text);
            if(updated&&updated.trim()!==""){
                task.text=updated.trim();
                saveTasks();
                renderTasks();
            }
        };

        const del=document.createElement("button");
        del.className="delete-btn";
        del.innerHTML='<i class="fa-solid fa-trash"></i>';
        del.onclick=()=>{
            tasks=tasks.filter(t=>t!==task);
            saveTasks();
            renderTasks();
        };

        actions.append(complete,edit,del);
        li.append(text,actions);
        taskList.appendChild(li);
    });

    updateStats();

}
addTaskBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();

    renderTasks();

});

taskInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {
        addTaskBtn.click();
    }

});

searchInput.addEventListener("input", renderTasks);

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        filterBtns.forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        filter = btn.dataset.filter;

        renderTasks();

    });

});

renderTasks();
