// ===== Letter Count =====
function countLetters() {
  const input = document.getElementById("inputText");
  const result = document.getElementById("result");
  result.innerHTML = "Letter count: " + input.value.length;
}

// ===== Counter =====
let count = 0;

function increase() {
  count++;
  document.getElementById("charCount").innerHTML = count;
}

function decrease() {
  count--;
  document.getElementById("charCount").innerHTML = count;
}

// ===== Swap Text =====
function swapText() {
  const input1 = document.getElementById("newInput");
  const input2 = document.getElementById("newInput2");
  let a = input1.value;
  input1.value = input2.value;
  input2.value = a;
}

// ===== To-Do List =====
let tasks = [];

function addTask() {
  let input = document.getElementById("todoInput");
  let task = input.value.trim();

  if (task) {
    tasks.push(task);      // add to array
    input.value = "";      // clear box
    renderList();          // refresh display
  }
}

function clearTasks() {
  tasks = [];              // reset array
  renderList();            // refresh display
}

function renderList() {
  let ul = document.getElementById("todoList");
  ul.innerHTML = "";       // clear old list

  for (let i = 0; i < tasks.length; i++) {
    ul.innerHTML +=
      '<li>' +
        '<span id="task-' + i + '">' + tasks[i] + '</span> ' +
        '<button onclick="editTask(' + i + ')">Edit</button>' +
        '<button onclick="deleteTask(' + i + ')">Delete</button>' +
      '</li>';
  }
}

function editTask(idx) {
  let newTask = prompt("Edit your task:", tasks[idx]);
  if (newTask !== null && newTask.trim() !== "") {
    tasks[idx] = newTask.trim();  // update array
    renderList();                 // refresh
  }
}

function deleteTask(idx) {
  tasks.splice(idx, 1);   // remove one task
  renderList();           // refresh
}
