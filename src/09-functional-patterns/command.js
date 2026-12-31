export class CommandManager {
    #undoStack = [];
    #redoStack = [];

    execute(command) {
        command.execute();
        this.#undoStack.push(command);
        this.#redoStack.length = 0;
    }

    undo() {
        const cmd = this.#undoStack.pop();
        if (!cmd) return false;
        cmd.undo();
        this.#redoStack.push(cmd);
        return true;
    }

    redo() {
        const cmd = this.#redoStack.pop();
        if (!cmd) return false;
        cmd.execute();
        this.#undoStack.push(cmd);
        return true;
    }
}
