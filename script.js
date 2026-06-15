const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {

    const remaining = tasks.filter(task => !task.completed).length;

    taskCount.textContent =
        `${remaining} Task${remaining !== 1 ? "s" : ""} Remaining`;

}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        const left = document.createElement("div");
        left.className = "left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {

            tasks[index].completed = checkbox.checked;

            saveTasks();

            renderTasks();

        });

        const text = document.createElement("span");
        text.className = "task-text";

        if (task.completed) {
            text.classList.add("completed");
        }

        text.textContent = task.text;

        left.appendChild(checkbox);
        left.appendChild(text);

        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete";

        deleteBtn.innerHTML = "";

        deleteBtn.addEventListener("click", () => {

            tasks.splice(index, 1);

            saveTasks();

            renderTasks();

        });

        li.appendChild(left);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

    updateCounter();

}

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") return;

    tasks.unshift({

        text: text,

        completed: false

    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

    taskInput.focus();

}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        addTask();

    }

});

renderTasks();