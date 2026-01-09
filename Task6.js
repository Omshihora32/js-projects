const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const totalTask = document.querySelector("#totalTask");
const completedTask = document.querySelector("#completedTask");

const STORAGE_KEY = "tasks";

/* ---------- Storage Helpers ---------- */
function getTasks() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function setTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/* ---------- UI Rendering ---------- */
function createTaskElement(task) {
    const li = document.createElement("li");
    li.className = "task";
    li.dataset.id = task.id;

    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
        <label>
            <input type="checkbox" ${task.completed ? "checked" : ""}>
            <span class="task-text">${task.text}</span>
        </label>
        <button class="delete">✕</button>
    `;

    return li;
}

function renderTasks() {
    taskList.innerHTML = "";
    const tasks = getTasks();

    tasks.forEach(task => {
        taskList.appendChild(createTaskElement(task));
    });

    updateStats();
}

/* ---------- Stats ---------- */
function updateStats() {
    const tasks = getTasks();
    totalTask.textContent = tasks.length;
    completedTask.textContent = tasks.filter(t => t.completed).length;
}

/* ---------- Add Task ---------- */
addBtn.addEventListener("click", () => {
    const value = taskInput.value.trim();
    if (!value) return;

    const tasks = getTasks();

    tasks.push({
        id: Date.now(),
        text: value,
        completed: false
    });

    setTasks(tasks);
    renderTasks();
    taskInput.value = "";
});

/* ---------- Task Actions (Delegation) ---------- */
taskList.addEventListener("click", e => {
    const li = e.target.closest(".task");
    if (!li) return;

    const tasks = getTasks();
    const taskId = Number(li.dataset.id);
    const task = tasks.find(t => t.id === taskId);

    if (e.target.type === "checkbox") {
        task.completed = e.target.checked;
        setTasks(tasks);
        renderTasks();
    }

    if (e.target.classList.contains("delete")) {
        setTasks(tasks.filter(t => t.id !== taskId));
        renderTasks();
    }
});

/* ---------- Init ---------- */
renderTasks();