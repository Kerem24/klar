function addProject() {
    // adding the project
    const projects = document.querySelector("#projects");
    const addProjectBtn = document.querySelector(".add-project-btn");
    const modal = document.querySelector("#projects-modal");
    const form = document.querySelector("#project-form");
    const input = document.querySelector("#project-name-input");
    const cancelBtn = document.querySelector("#cancel-btn");

    addProjectBtn.addEventListener("click", () => {
        modal.showModal();
    });

    cancelBtn.addEventListener("click", () => {
        modal.close();
    });

    form.addEventListener("submit", e => {
        e.preventDefault();

        const newProject = document.createElement("div");
        newProject.textContent = input.value;
        newProject.classList.add("project");
        projects.appendChild(newProject)

        form.reset();
        modal.close();
    });

}

export default addProject;