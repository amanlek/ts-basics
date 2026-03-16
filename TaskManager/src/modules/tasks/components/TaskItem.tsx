import type { Task } from "../types/task.types";

interface TaskItemProps {
  task: Task;
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
}

/*
DUMB COMPONENT

Responsibilities:
• Display single task
• No business logic
*/

function TaskItem({ task, deleteTask, toggleTask }: TaskItemProps) {

  return (

    <li>

      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none"
        }}
      >
        {task.text}
      </span>

      <button onClick={() => toggleTask(task.id)}>
        Toggle
      </button>

      <button onClick={() => deleteTask(task.id)}>
        Delete
      </button>

    </li>

  );

}

export default TaskItem;