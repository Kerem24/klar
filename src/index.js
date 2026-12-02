import "./styles.css"

import Todo from "./modules/todoClass";
// new Todo(title, description, priority)

// render default project
import renderDefaultProject from "./modules/renderDefaultProject";
renderDefaultProject();

// add new project logic
import addProject from "./modules/addProject";
addProject();