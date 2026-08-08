// DOM references
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskContainer = document.getElementById("taskContainer");

// Event listener for form submission
taskForm.addEventListener("submit", function(e) {
  e.preventDefault();
  
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    addTask(taskText);
    taskInput.value = ""; // Clear input field
    saveTasks(); // Persist changes
  }
});

// Function to add a task element to the DOM
function addTask(taskText, isCompleted = false) {
  // 1. Create <li> container
  const li = document.createElement("li");
  
  // 2. Create text span
  const span = document.createElement("span");
  span.textContent = taskText;
  li.appendChild(span);

  if (isCompleted) {
    li.classList.add("completed");
  }

  // Action buttons wrapper for clean layout
  const buttonGroup = document.createElement("div");
  buttonGroup.classList.add("button-group");

  // 3. Create "Complete" button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";
  completeBtn.classList.add("complete-btn");
  completeBtn.addEventListener("click", function() {
    completeTask(li);
  });

  // 4. Create "Delete" button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", function() {
    deleteTask(li);
  });

  // 5. Append controls and task to DOM
  buttonGroup.appendChild(completeBtn);
  buttonGroup.appendChild(deleteBtn);
  li.appendChild(buttonGroup);
  taskContainer.appendChild(li);
}

// Function to mark task as complete/incomplete
function completeTask(taskElement) {
  taskElement.classList.toggle("completed");
  saveTasks(); // Persist completed state
}

// Function to delete task
function deleteTask(taskElement) {
  taskElement.remove();
  saveTasks(); // Persist deletion
}

// Function to save tasks to localStorage
function saveTasks() {
  const tasks = [];
  const taskItems = taskContainer.querySelectorAll("li");

  taskItems.forEach(item => {
    const text = item.querySelector("span").textContent;
    const isCompleted = item.classList.contains("completed");
    tasks.push({ text, completed: isCompleted });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Function to load tasks from localStorage on startup
function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");
  if (savedTasks) {
    const tasks = JSON.parse(savedTasks);
    tasks.forEach(task => {
      addTask(task.text, task.completed);
    });
  }
}

// Initialize app when window loads
window.onload = function() {
  loadTasks();
};