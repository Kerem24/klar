class Project {
    #id;
    #todos = [];

    constructor(title, description, priority) {
        this.title = title;
        this.description = description;
        this.priority = priority;

        this.#id = crypto.randomUUID();
    }

    get id() {
        return this.#id;
    }

    get todos() {
        return [...this.#todos];
    }

    addTodo(todo) {
        this.#todos.push(todo);
    }

    removeTodo(todoId) {
        this.#todos = this.#todos.filter((t) => t.id !== todoId);
    }
}

export default Project;