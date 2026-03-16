import TaskItem from "./TaskItem";
import type { Task } from "../types/task.types";

interface TaskListProps {
  tasks: Task[];
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
}

/*
DUMB COMPONENT

Responsibilities:
• Render tasks UI
• Receive data via props
• Trigger callbacks
*/

function TaskList({ tasks, deleteTask, toggleTask }: TaskListProps) {

  return (

    <ul>

      {tasks.map(task => (

        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />

      ))}

    </ul>

  );

}

export default TaskList;