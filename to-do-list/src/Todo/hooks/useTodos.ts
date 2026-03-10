import { useReducer } from "react";
import { todoReducer } from "../components/todoReducer";

export const useTodos = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);

  const addTodo = (text: string) => {
    dispatch({ type: "ADD", payload: text });
  };

  const toggleTodo = (id: number) => {
    dispatch({ type: "TOGGLE", payload: id });
  };

  const deleteTodo = (id: number) => {
    dispatch({ type: "DELETE", payload: id });
  };

  return { todos, addTodo, toggleTodo, deleteTodo };
};
