import "./styles.css"

const inboxBtn = document.querySelector(".inbox-btn");
const addTaskBtn = document.querySelector(".add-task-btn");
const addProjectBtn = document.querySelector(".add-project-btn");


class Todo {
    constructor(title, description, priority) {
        this.title = title;
        this.description = description;
        this.priority = priority;
    }
}

// const exampleTodo = new Todo("Sleep", "You need to sleep for at least 8 hours!", "high");

const projectsSection = document.querySelector("#projects");

addProjectBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const proj = document.createElement("div");
    proj.textContent = `New Project`;
    proj.classList.add("project");

    projectsSection.appendChild(proj);


});