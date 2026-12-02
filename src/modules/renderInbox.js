import Project from "./projectClass";
import { displayProjectView } from "./renderProject";

export const inboxProject = new Project("Inbox", "Personal tasks and quick notes", "medium");

function renderInbox() {
    const inboxBtn = document.querySelector(".inbox-btn");

    inboxBtn.addEventListener("click", (e) => {
        e.preventDefault();
        displayProjectView(inboxProject);
    });

    displayProjectView(inboxProject);
}

export default renderInbox;