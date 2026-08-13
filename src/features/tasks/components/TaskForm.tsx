import { useState, type FormEvent } from "react";
import type { Task, TaskStatus } from "../types/task.types";

type TaskFormProps = {
    onAddTask: (task: Task) => void
}

function TaskForm({onAddTask}: TaskFormProps){
    const [title, setTitle] = useState("");
    const [status, setStatus] = useState<TaskStatus>("Todo");

    function HandleSubmit(event: FormEvent<HTMLFormElement>){
        event.preventDefault();
        if(!title.trim())
            return;
        const newTask: Task = {
            id: Date.now(),
            title: title.trim(),
            status
        }

        onAddTask(newTask);
        setTitle("");
        setStatus("Todo");
    }

    return (
        <form onSubmit={HandleSubmit}>
            <h2>Create Task</h2>

            <div>
                <label htmlFor="task-title">Title</label>

                <input
                id="task-title"
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Enter task title"
                />
            </div>

            <div>
                <label htmlFor="task-status">Status</label>

                <select
                id="task-status"
                value={status}
                onChange={(event) =>
                    setStatus(event.target.value as TaskStatus)
                }
                >
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
                </select>
            </div>

            <button type="submit">
                Create Task
            </button>
        </form>
    );
}

export default TaskForm;