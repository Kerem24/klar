import "./styles.css"
import Todo from "./modules/todoClass";
// new Todo(title, description, priority)

import renderDefaultProject from "./modules/renderDefaultProject";

const inboxBtn = document.querySelector(".inbox-btn");
const addTaskBtn = document.querySelector(".add-task-btn");
const addProjectBtn = document.querySelector(".add-project-btn");


const projectsSection = document.querySelector("#projects");

// default project
const defaultProject = document.createElement("div");
defaultProject.textContent = "My Project";
defaultProject.classList.add("project");
projectsSection.appendChild(defaultProject);


addProjectBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const proj = document.createElement("div");
    proj.textContent = `New Project`;
    proj.classList.add("project");

    projectsSection.appendChild(proj);


});