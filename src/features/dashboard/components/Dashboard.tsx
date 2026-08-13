import { useState } from "react";
import type { Task } from "../../tasks/types/task.types";
import TaskList from "../../tasks/components/TaskList";
import TaskForm from "../../tasks/components/TaskForm";

function Dashboard() {

    const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Design Dashboard",
      status: "todo",
    },
    {
      id: 2,
      title: "Implement Authentication",
      status: "in-progress",
    },
    {
      id: 3,
      title: "Create Project API",
      status: "done",
    },
  ]);

  function DeleteTask(id: number) {
    setTasks((previousTasks)=>
        previousTasks.filter(
            (tasks) => tasks.id !== id
        )
    );
  }

  function AddTask(task: Task) {
    setTasks((previousTasks)=>[
    ...previousTasks,
    task])
  }
    // const [taskCount, setTaskCount] = useState(0);

    // function addTask(){
    //     setTaskCount(taskCount);
    // }

    return (
        <section>
            <div>
                <h3>Dashboard</h3>
                <p>Total tasks: {tasks.length}</p>
            </div>
            <TaskForm onAddTask={AddTask}/>
            <TaskList tasks={tasks}
            onDeleteTasks = {DeleteTask}/>
            {/* <button onClick={addTask}>
                Add Task
            </button> */}
        </section>
    );
}

export default Dashboard;