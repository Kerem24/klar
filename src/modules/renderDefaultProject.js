import Project from "./projectClass";
import renderProject, { projectsMap } from "./renderProject";

function renderDefaultProject() {
    const projects = document.querySelector("#projects");

    const defaultProject = new Project("Default Project", "Default tasks", "medium");
    projectsMap.set(defaultProject.id, defaultProject);

    const projectEl = document.createElement("div");
    projectEl.textContent = defaultProject.title;
    projectEl.classList.add("project");
    projectEl.id = defaultProject.id;
    projects.appendChild(projectEl);

    renderProject();
}

export default renderDefaultProject;