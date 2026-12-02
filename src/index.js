import "./styles.css"
import Todo from "./modules/class";
// new Todo(title, description, priority)

const inboxBtn = document.querySelector(".inbox-btn");
const addTaskBtn = document.querySelector(".add-task-btn");
const addProjectBtn = document.querySelector(".add-project-btn");


const projectsSection = document.querySelector("#projects");

addProjectBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const proj = document.createElement("div");
    proj.textContent = `New Project`;
    proj.classList.add("project");

    projectsSection.appendChild(proj);


});