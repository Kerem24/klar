import Todo from "./todoClass";
import { inboxProject } from "./renderInbox";

export const projectsMap = new Map();

export function displayProjectView(project) {
    const content = document.querySelector("#content");
    content.innerHTML = "";

    const header = document.createElement("div");
    header.classList.add("project-header");

    const titleRow = document.createElement("div");
    titleRow.classList.add("project-title-row");

    const title = document.createElement("h1");
    title.classList.add("project-view-title");
    title.textContent = project.title;

    const priority = document.createElement("span");
    priority.classList.add("priority-badge", `priority-${project.priority.toLowerCase()}`);
    priority.textContent = project.priority;

    titleRow.append(title, priority);

    if (project !== inboxProject) {
        const deleteProjectBtn = document.createElement("button");
        deleteProjectBtn.classList.add("delete-project-header-btn");
        deleteProjectBtn.textContent = "Delete Project";
        deleteProjectBtn.addEventListener("click", () => {
            projectsMap.delete(project.id);
            const sidebarEl = document.getElementById(project.id);
            if (sidebarEl) sidebarEl.remove();
            displayProjectView(inboxProject);
        });
        titleRow.appendChild(deleteProjectBtn);
    }

    const desc = document.createElement("p");
    desc.classList.add("project-view-desc");
    desc.textContent = project.description;

    header.append(titleRow, desc);

    const todoForm = document.createElement("form");
    todoForm.classList.add("add-todo-form");
    todoForm.innerHTML = `
        <input type="text" id="todo-title-input" placeholder="Add a new task..." required />
        <div class="todo-form-controls">
            <input type="date" id="todo-date-input" />
            <select id="todo-priority-select">
                <option value="low">Low</option>
                <option value="medium" selected>Medium</option>
                <option value="high">High</option>
            </select>
            <button type="submit" class="add-todo-btn">+ Add</button>
        </div>
    `;

    todoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const titleVal = todoForm.querySelector("#todo-title-input").value.trim();
        const dateVal = todoForm.querySelector("#todo-date-input").value;
        const priorityVal = todoForm.querySelector("#todo-priority-select").value;

        if (!titleVal) return;

        const newTodo = new Todo(titleVal, dateVal, priorityVal);
        project.addTodo(newTodo);
        displayProjectView(project);
    });

    const todoList = document.createElement("div");
    todoList.classList.add("todo-list");

    if (project.todos.length === 0) {
        const emptyState = document.createElement("p");
        emptyState.classList.add("empty-todos-msg");
        emptyState.textContent = "No tasks in this project yet. Add one above.";
        todoList.appendChild(emptyState);
    } else {
        project.todos.forEach((todo) => {
            const item = document.createElement("div");
            item.classList.add("todo-item", `todo-border-${todo.priority.toLowerCase()}`);
            if (todo.isCompleted) item.classList.add("completed");

            const leftGroup = document.createElement("div");
            leftGroup.classList.add("todo-left");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.classList.add("todo-checkbox");
            checkbox.checked = todo.isCompleted;
            checkbox.addEventListener("change", () => {
                todo.toggleComplete();
                displayProjectView(project);
            });

            const text = document.createElement("span");
            text.classList.add("todo-title");
            text.textContent = todo.title;

            leftGroup.append(checkbox, text);

            const rightGroup = document.createElement("div");
            rightGroup.classList.add("todo-right");

            if (todo.dueDate) {
                const dateBadge = document.createElement("span");
                dateBadge.classList.add("todo-date-badge");
                dateBadge.textContent = `📅 ${todo.dueDate}`;
                rightGroup.appendChild(dateBadge);
            }

            const priorityBadge = document.createElement("span");
            priorityBadge.classList.add("priority-badge", `priority-${todo.priority.toLowerCase()}`);
            priorityBadge.textContent = todo.priority;

            const deleteBtn = document.createElement("button");
            deleteBtn.classList.add("todo-delete-btn");
            deleteBtn.title = "Delete Task";
            deleteBtn.innerHTML = "&times;";
            deleteBtn.addEventListener("click", () => {
                project.removeTodo(todo.id);
                displayProjectView(project);
            });

            rightGroup.append(priorityBadge, deleteBtn);
            item.append(leftGroup, rightGroup);
            todoList.appendChild(item);
        });
    }

    content.append(header, todoForm, todoList);
}

function renderProject() {
    const selectProjects = document.querySelectorAll(".project");

    selectProjects.forEach((el) => {
        el.onclick = (e) => {
            e.preventDefault();
            const project = projectsMap.get(el.id);
            if (!project) return;

            displayProjectView(project);
        };
    });
}

export default renderProject;