const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

//Load data from LocalStorage
window.onload = function () {
  displayTasks();
};

function addTask() {
  if (inputBox.value === "") {
    alert("You must write something!");
  } else {
    createTaskElement(inputBox.value);
    saveData();
  }
  inputBox.value = "";
}

// Task UI
function createTaskElement(taskText) {
  let li = document.createElement("li");
  li.innerHTML = `
        <span class="text">${taskText}</span>
        <div class="btn-group">
            <button onclick="editTask(this)">Edit</button>
            <button onclick="deleteTask(this)">Delete</button>
        </div>
    `;
  listContainer.appendChild(li);
}

function deleteTask(el) {
  el.parentElement.parentElement.remove();
  saveData();
}

function editTask(el) {
  let span = el.parentElement.parentElement.querySelector(".text");
  let newText = prompt("Edit your task:", span.innerText);
  if (newText !== null && newText.trim() !== "") {
    span.innerText = newText;
    saveData();
  }
}

// Store the tasks in LocalStorage
function saveData() {
  localStorage.setItem("tasks", listContainer.innerHTML);
}

//Get the tasks from LocalStorage
function displayTasks() {
  const savedTasks = localStorage.getItem("tasks");
  if (savedTasks) {
    listContainer.innerHTML = savedTasks;
  }
}
