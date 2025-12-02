let tasks = [];

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addTaskBtn");
const list = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

// Añadir tarea
function addTask() {
    const text = input.value.trim();
    if (text === "") return;

    tasks.push({ description: text, completed: false });

    input.value = "";
    renderTasks();
}

// Renderizar tareas
function renderTasks() {
    list.innerHTML = "";

    // Ordenar: primero pendientes, luego completadas
    const sortedTasks = tasks.sort((a, b) => a.completed - b.completed);

    sortedTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task" + (task.completed ? " completed" : "");

        li.innerHTML = `
            <span>${task.description}</span>
            <div>
                <button onclick="toggleTask(${index})">✔</button>
                <button onclick="deleteTask(${index})">✖</button>
            </div>
        `;

        list.appendChild(li);
    });
}

// Marcar o desmarcar tarea
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

// Eliminar tarea
function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}
