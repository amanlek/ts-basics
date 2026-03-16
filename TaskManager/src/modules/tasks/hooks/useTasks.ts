import { useState } from "react";
import type { Task } from "../types/task.types";

/*
CUSTOM HOOK

Responsibilities:
• Manage task state
• Provide handlers
*/

export default function useTasks() {

  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (text: string) => {

    const newTask: Task = {
      id: Date.now(),
      text,
      completed: false
    };

    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleTask = (id: number) => {

    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );

  };

  return {
    tasks,
    addTask,
    deleteTask,
    toggleTask
  };

}