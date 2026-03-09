//import { Layout, Typography } from "antd";
import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import useTasks from "./useTasks";



const Index = () => {
    const { tasks, addTask, deleteTask } = useTasks();

  return (
    <>
    
        <TaskForm addTask={addTask} />
        <TaskList tasks={tasks} deleteTask={deleteTask} />

    </>
  )
}

export default Index



