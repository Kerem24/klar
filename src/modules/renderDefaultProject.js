function renderDefaultProject() {
    const projects = document.querySelector("#projects");

    const defaultProject = document.createElement("div");
    defaultProject.textContent = "My Project";
    defaultProject.classList.add("project");
    projects.appendChild(defaultProject);
}

export default renderDefaultProject;