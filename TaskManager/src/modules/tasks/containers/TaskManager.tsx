import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";
import EmptyState from "../components/EmptyState";
import useTasks from "../hooks/useTasks";

/*
SMART COMPONENT

Responsibilities:
• Manage business logic
• Use custom hooks
• Pass data and callbacks to UI components
*/

function TaskManager() {

  const { tasks, addTask, deleteTask, toggleTask } = useTasks();

  return (

    <div>

      <TaskInput addTask={addTask} />

      {tasks.length === 0
        ? <EmptyState />
        : <TaskList
            tasks={tasks}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
          />
      }

    </div>

  );

}

export default TaskManager;