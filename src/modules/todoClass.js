class Todo {
    #id;

    constructor(title, dueDate = null, priority = 'medium') {
        this.title = title;
        this.dueDate = dueDate;
        this.priority = priority;
        this.isCompleted = false;
        this.#id = crypto.randomUUID();
    }

    get id() {
        return this.#id;
    }

    toggleComplete() {
        this.isCompleted = !this.isCompleted;
    }
}

export default Todo;