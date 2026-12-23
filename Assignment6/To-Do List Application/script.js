// Get HTML elements
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

let tasks = [];

// Add new task
function addTask() {
  let taskName = taskInput.value.trim();

  // Prevent empty tasks
  if (taskName === "") {
    alert("Please enter a task!");
    return;
  }

  let task = {
    name: taskName,
    completed: false,
  };

  tasks.push(task);

  taskInput.value = "";

  displayTasks();
}

// Display all tasks
function displayTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    let taskLeft = document.createElement("div");
    taskLeft.className = "task-left";

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.onchange = function () {
      tasks[index].completed = checkbox.checked;
      displayTasks();
    };

    let span = document.createElement("span");
    span.innerText = task.name;

    if (task.completed) {
      span.classList.add("completed");
    }

    taskLeft.appendChild(checkbox);
    taskLeft.appendChild(span);

    let deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.onclick = function () {
      deleteTask(index);
    };

    li.appendChild(taskLeft);
    li.appendChild(deleteButton);

    taskList.appendChild(li);
  });

  updateCount();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);

  displayTasks();
}

// Update total and completed task count
function updateCount() {
  document.getElementById("totalTasks").innerText = tasks.length;

  let completed = tasks.filter((task) => task.completed).length;

  document.getElementById("completedTasks").innerText = completed;
}

// Add task using Enter key
taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});
