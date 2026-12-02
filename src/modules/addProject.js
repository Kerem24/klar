import Project from "./projectClass";
import renderProject, { projectsMap, displayProjectView } from "./renderProject";
import { inboxProject } from "./renderInbox";

function addProject() {
    const projects = document.querySelector("#projects");
    const addProjectBtn = document.querySelector(".add-project-btn");
    const modal = document.querySelector("#projects-modal");
    const form = document.querySelector("#project-form");
    const cancelBtn = document.querySelector("#cancel-btn");

    const name = document.querySelector("#project-name-input");
    const description = document.querySelector("#project-description-input");
    const priority = document.querySelector("#project-priority-select");

    addProjectBtn.addEventListener("click", () => {
        modal.showModal();
    });

    cancelBtn.addEventListener("click", () => {
        modal.close();
    });

    form.addEventListener("submit", e => {
        e.preventDefault();

        const project = new Project(name.value, description.value, priority.value);
        projectsMap.set(project.id, project);

        const newProject = document.createElement("div");
        newProject.classList.add("project");
        newProject.id = project.id;

        const projectTitle = document.createElement("span");
        projectTitle.textContent = project.title;

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-project-btn");
        deleteBtn.innerHTML = "&times;";
        deleteBtn.title = "Delete Project";

        deleteBtn.addEventListener("click", (event) => {
            event.stopPropagation();
            projectsMap.delete(project.id);
            newProject.remove();
            displayProjectView(inboxProject);
        });

        newProject.append(projectTitle, deleteBtn);
        projects.appendChild(newProject);

        renderProject();
        displayProjectView(project);

        form.reset();
        modal.close();
    });
}

export default addProject;