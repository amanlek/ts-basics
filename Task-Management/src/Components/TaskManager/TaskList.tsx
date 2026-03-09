import { List } from "antd";
import type { Task } from "./task";
import TaskItem from "./TaskItem";
import { useMemo } from "react";

interface Props {
  tasks: Task[];
  deleteTask: (id: number) => void;
}

const TaskList = ({ tasks, deleteTask }: Props) => {
  console.log("TaskList Rendered");

  const sortedTasks = useMemo(() => {
  return [...tasks].sort((a, b) => {
    const aImp = a.important ? 1 : 0;
    const bImp = b.important ? 1 : 0;
    return bImp - aImp;
  });
}, [tasks]);


  return (
    <List
      rowKey={"id"}
      style={{ marginTop: 30 }}
      bordered
      dataSource={sortedTasks}
      renderItem={(task) => (
        <TaskItem task={task} deleteTask={deleteTask} />
      )}
    />
  )
}

export default TaskList

