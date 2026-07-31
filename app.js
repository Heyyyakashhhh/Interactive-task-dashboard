// [FIXED] file ke naam me .js lagana bohot zaroori hai!
import { getLiveWeather } from "./weather.js";
import { handleTask, renderTask, taskArr } from "./task.js";

// DOM Elements jo sirf event listener lagane ke liye chahiye
const taskInput = document.querySelector("#task-input");
const addTaskButton = document.querySelector(".task-button");
const searchTask = document.querySelector("#search-input");

let timeidOut;

// Search ka logic
searchTask.addEventListener("input", (event) => {
  clearTimeout(timeidOut);

  timeidOut = setTimeout(() => {
    const searchText = event.target.value.toLowerCase();

    // taskArr task.js se import hokar aayi hai
    const filteredTask = taskArr.filter((task) => {
      return task.task.toLowerCase().includes(searchText);
    });

    renderTask(filteredTask);
  }, 500);
});

// Button Click
addTaskButton.addEventListener("click", handleTask);

// Enter Key
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleTask();
  }
});

// -- APP START HOTE HI KYA KYA CHALANA HAI -- //
getLiveWeather();
setInterval(getLiveWeather, 300000); // 5 mins
renderTask();
