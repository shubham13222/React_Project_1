import type { Task } from "../types/task.types";

type TaskCardProps = {
    task: Task;
    onDeleteTasks: (id : number) => void;
}

function TaskCard({ task, onDeleteTasks } : TaskCardProps) {
    return (
        <div>
            <h4>{task.title}</h4>
            <p>Status: {task.status}</p>
            <button onClick={() => onDeleteTasks(task.id)}>Delete Task</button>
        </div>
    )
}

export default TaskCard;