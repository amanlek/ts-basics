import { List } from "antd";
import type { Task } from "./task";
import TaskItem from "./TaskItem";

interface Props {
  tasks: Task[];
  deleteTask: (id: number) => void;
}

const TaskList = ({ tasks, deleteTask }: Props) => {
  console.log("TaskList Rendered");
  return (
    <List
      style={{ marginTop: 30 }}
      bordered
      dataSource={tasks}
      renderItem={(task) => (
        <TaskItem task={task} deleteTask={deleteTask} />
      )}
    />
  )
}

export default TaskList

