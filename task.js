// 1. Task ke saare DOM Elements yahan rakho
const taskInput = document.querySelector("#task-input");
const inputList = document.querySelector("#taskList");
const btnPending = document.querySelector("#btn-pending");
const btnComplete = document.querySelector("#btn-complete");
const btnAll = document.querySelector("#btn-all");

// 2. taskArr ko export kar diya taaki app.js me search ke kaam aa sake
export let taskArr = JSON.parse(localStorage.getItem("myTasks")) || [];

// 3. LocalStorage ka function
function savetoLocalStorage() {
  localStorage.setItem("myTasks", JSON.stringify(taskArr));
}

// 4. Handle Task
export function handleTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return alert("Please enter your task first");
  }

  const now = new Date();
  const timeString = now.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const newTask = {
    id: Date.now(),
    task: taskText,
    isTaskComplete: false,
    createdAt: timeString,
  };

  taskArr.push(newTask);
  taskInput.value = "";

  savetoLocalStorage();
  renderTask();
}

// 5. Render Task
// 5. Render Task (Updated for better UI)
export function renderTask(tasksToRender = taskArr) {
  inputList.innerHTML = "";

  tasksToRender.forEach((task) => {
    const li = document.createElement("li");
    li.setAttribute("data-id", task.id);

    // Ek div banaya jo Task Name aur Date ko ek sath rakhega
    const taskContentDiv = document.createElement("div");
    taskContentDiv.className = "task-content";

    // Task Name
    const taskName = document.createElement("span");
    taskName.textContent = task.task;
    taskName.className = "task-title";

    // Date Text
    const dateText = document.createElement("small");
    dateText.textContent = task.createdAt ? `${task.createdAt}` : "";
    dateText.style.color = "#888";
    dateText.style.fontSize = "0.75em";
    dateText.style.marginTop = "4px";

    // In dono ko div mein daal diya
    taskContentDiv.appendChild(taskName);
    taskContentDiv.appendChild(dateText);

    // Delete Button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "❌";
    deleteButton.className = "delete-btn";

    if (task.isTaskComplete) {
      taskName.style.textDecoration = "line-through";
      taskName.style.color = "#9ca3af";
    }

    deleteButton.addEventListener("click", (event) => {
      event.stopPropagation();
      deleteTask(task.id);
    });

    li.addEventListener("click", () => {
      toggelTaskFunction(task.id);
    });

    // Ab LI ke andar 2 cheezein jayengi: Left mein Text (Div), Right mein Delete Button
    li.appendChild(taskContentDiv);
    li.appendChild(deleteButton);

    inputList.appendChild(li);
  });
}

// 6. Toggle & Delete
export function toggelTaskFunction(clickID) {
  taskArr = taskArr.map((task) => {
    if (task.id === clickID) {
      return { ...task, isTaskComplete: !task.isTaskComplete };
    }
    return task;
  });

  savetoLocalStorage();
  renderTask();
}

export function deleteTask(clickID) {
  taskArr = taskArr.filter((task) => {
    return task.id != clickID;
  });
  savetoLocalStorage();
  renderTask();
}

//Return pending task only...
btnPending.addEventListener("click", () => {
  const pendingTask = taskArr.filter((pendTask) => {
    return !pendTask.isTaskComplete;
  });
  renderTask(pendingTask);
});

//Return Completed task only...
btnComplete.addEventListener("click", () => {
  const completedTask = taskArr.filter((compTask) => {
    return compTask.isTaskComplete;
  });
  renderTask(completedTask);
});

//Return All task only...
btnAll.addEventListener("click", () => {
  renderTask(taskArr);
});
