import {  useCallback, useState } from "react";
import type { Task } from "./task";
import dayjs from "dayjs";

function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const addTask = (title: string, date: dayjs.Dayjs, important:boolean) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      date,
      important
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const deleteTask = useCallback((id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  },[]);

  return { tasks, addTask, deleteTask };
}

export default useTasks;