const taskText = document.getElementById("task-text");
const taskDate = document.getElementById("task-date");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add task
addBtn.addEventListener("click", () => {
  const text = taskText.value.trim();
  const date = taskDate.value;

  if (text === "" || date === "") {
    alert("Please enter task and date!");
    return;
  }

  const task = { text, date, completed: false };
  tasks.push(task);
  saveTasks();
  renderTasks();
  taskText.value = "";
});

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  const selectedDate = taskDate.value;

  tasks
    .filter(t => !selectedDate || t.date === selectedDate)
    .forEach((task, index) => {
      const li = document.createElement("li");
      li.className = "task-item" + (task.completed ? " completed" : "");

      li.innerHTML = `
        <span>${task.text} (${task.date})</span>
        <div class="task-actions">
          <button class="complete-btn">✔</button>
          <button class="delete-btn">🗑</button>
        </div>
      `;

      // Complete task
      li.querySelector(".complete-btn").addEventListener("click", () => {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
      });

      // Delete task
      li.querySelector(".delete-btn").addEventListener("click", () => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
      });

      taskList.appendChild(li);
    });
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

taskDate.addEventListener("change", renderTasks);
window.addEventListener("load", renderTasks);
