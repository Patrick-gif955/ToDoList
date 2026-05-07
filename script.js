"use strict";
const input_box = document.getElementById("input");
const addBTN = document.getElementById("btn");
const listTask = document.getElementById("listTask");

function addTask() {
  event.preventDefault();
  if (input_box.value.trim() !== "") {
    const input_text = input_box.value.trim();
    const list_items = document.createElement("li");
    list_items.innerHTML = ` ${input_text}  <button class ="delete-btn">Delete</button>`;

    listTask.appendChild(list_items);
    input_box.value = "";

    saveNewTaskToLocalStorage(input_text);
    attachTaskEventListeners(list_items, input_text);
  } else {
    alert("Please Enter a Task");
  }
}

function attachTaskEventListeners(list_items, input_text) {
  const deleteBTN = list_items.querySelector(".delete-btn");
  deleteBTN.addEventListener("click", () => {
    list_items.remove();
    removeTasksFromLocalStorage(input_text);
  });
  list_items.addEventListener("click", function (e) {
    if (e.target !== deleteBTN) {
      list_items.classList.toggle("completed");
      updateTaskStatusInLocalStorage(
        input_text,
        list_items.classList.contains("completed"),
      );
    }
  });
}

function saveNewTaskToLocalStorage(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: task, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskStatusInLocalStorage(task, isCompleted) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.map((t) =>
    t.text === task ? { text: task, completed: isCompleted } : t,
  );
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
//alert("HELLO WORLD, HELLO PURPOSE ")

function removeTasksFromLocalStorage(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter((t) => t.text !== task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasksFromLocalStorage() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach((task) => {
    const list_items = document.createElement("li");
    list_items.innerHTML = ` ${task.text} <button class = "delete-btn">Delete</button>`;

    if (task.completed) {
      list_items.classList.add("completed");
    }

    listTask.appendChild(list_items);
    attachTaskEventListeners(list_items, task.text);
  });
}

addBTN.addEventListener("click", addTask);
loadTasksFromLocalStorage();
