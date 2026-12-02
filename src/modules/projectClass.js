class Project {
    #id;
    constructor(title, description, priority) {
        this.title = title;
        this.description = description;
        this.priority = priority;

        this.#id = crypto.randomUUID();
    }

    get id() {
        return this.#id;
    }
}

export default Project;