import type { Task } from "../types/task.types";
import TaskCard from "./TaskCard";

type TaskListProps = {
    tasks: Task[];
    onDeleteTasks: (id: number) => void;
}

function TaskList({ tasks, onDeleteTasks } : TaskListProps) {
    return (
        <section>
            <h5>Tasks</h5>
            {tasks.map((task) => (
                <TaskCard
                key={task.id}
                task={task}
                onDeleteTasks = {onDeleteTasks}
                />
            ))}
        </section>
    );

}

export default TaskList;