import Project from "./projectClass";

function addProject() {
    // adding the project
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

        const newProject = document.createElement("div");
        newProject.textContent = name.value;
        newProject.classList.add("project");
        projects.appendChild(newProject)

        const project = new Project(name.value, description.value, priority.value);
        console.log("New Project has been added:", project);

        form.reset();
        modal.close();
    });

}

export default addProject;