import { fetchTodos as getTasks } from "./api.js";
import {
    showLoading,
    showError,
    showTasks,
    getTaskTitle,
    clearTaskInput,
    showFormError,
    getForm,
    getTaskList
} from "./ui.js";
let tasks = [];
let nextId = 11;
async function startApp() {
    showLoading();

    try {
        tasks = await getTasks();
        showTasks(tasks);
    } catch (error) {
        showError();
        console.log(error);
    }
}
getForm().addEventListener("submit", function(event) {
    event.preventDefault();

    const title = getTaskTitle();

    if (title === "") {
        showFormError("Please enter a task first.");
        return;
    }

    const newTask = {
        id: nextId,
        title: title,
        completed: false
    };

    nextId = nextId + 1;

    tasks.push(newTask);

    clearTaskInput();
    showTasks(tasks);
});

document.addEventListener("task-toggle", function(event) {
    const taskId = event.detail;

    tasks = tasks.map(function(task) {
        if (task.id === taskId) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    showTasks(tasks);
});



document.addEventListener("task-delete", function(event) {
    const taskId = event.detail;

    tasks = tasks.filter(function(task) {
        return task.id !== taskId;
    });

    showTasks(tasks);
});

startApp();