const taskList = document.getElementById("task-list");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const emptyState = document.getElementById("empty-state");
const taskInput = document.getElementById("task-input");
const taskForm = document.getElementById("task-form");
const completedCount = document.getElementById("completed-count");
export function getForm() {
    return taskForm;
}

export function getTaskTitle() {
    return taskInput.value.trim();
}

export function clearTaskInput() {
    taskInput.value = "";
}

export function getTaskList() {
    return taskList;
}

export function showFormError(message) {
    errorMessage.textContent = message;
}

export function showTasks(tasks) {
    taskList.innerHTML = "";
    loading.style.display = "none";
    errorMessage.textContent = "";
    emptyState.textContent = "";
    const completed = tasks.filter(function(task) {
        return task.completed;
    });
    completedCount.textContent = completed.length;
    if (tasks.length === 0) {
        emptyState.textContent = "No tasks available.";
        return;
    }

    tasks.forEach(function(task) {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const title = document.createElement("span");
        title.textContent = task.title;

        const completeButton = document.createElement("button");
        completeButton.type = "button";
        completeButton.textContent = task.completed ? "Undo" : "Complete";

        completeButton.addEventListener("click", function() {
            document.dispatchEvent(
                new CustomEvent("task-toggle", {
                    detail: task.id
                })
            );
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            document.dispatchEvent(
                new CustomEvent("task-delete", {
                    detail: task.id
                })
            );
        });

        li.appendChild(title);
        li.appendChild(completeButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });
}

export function showLoading() {
    loading.style.display = "block";
}

export function showError() {
    loading.style.display = "none";
    errorMessage.textContent = "Failed to load tasks.";
}