function addTask(){
     let taskInput = document.getElementById("taskInput");
     let taskText = taskInput.value.trim();
     if(taskText === ""){
        alert("Enter a task");
        return;
     } 

     let li = document.createElement("li");
     li.innerHTML=`
     <span>${taskText}</span> 
     <div>
        <button onclick="completeTask(this)">Complete</button>
        <button onclick="editTask(this)">Edit</button>
        <button onclick="deleteTask(this)">Delete</button>
        </div>
        `;

        document.getElementById("taskList").appendChild(li);
        saveTasks();

        taskInput.value = "";
        updateCount();
    }
function deleteTask(btn){
    btn.parentElement.parentElement.remove();
    saveTasks();
    updateCount();
}

function editTask(btn){
    let li=btn.parentElement.parentElement;
    let span = li.querySelector("span");
    let newTask = prompt("Edit task:",span.innerText);
    if(newTask !== null&&newTask.trim()!== ""){
        span.innerText = newTask;
        saveTasks();
    }
}

function completeTask(btn){
    let task = btn.parentElement.parentElement.querySelector("span");
    task.style.textDecoration = "line-through";
    task.style.color = "green";
    saveTasks();
}

function updateCount(){
      let count = document.querySelectorAll("#taskList li").length;
      document.getElementById("taskCount").innerText = "Tasks: " + count;
}

function saveTasks(){
    localStorage.setItem("tasks",document.getElementById("taskList").innerHTML);
}

function loadTasks(){
    let savedTasks = localStorage.getItem("tasks");

    if(savedTasks){
         document.getElementById("taskList").innerHTML = savedTasks;
    }
    updateCount();
}
loadTasks();