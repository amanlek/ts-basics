import { Box } from "@mui/material";
import TodoList from "./TodoList";
import TodoInput from "./TodoInput";
import { useTodos } from "../hooks/useTodos";

const TodoApp = () => {
  /**
   * useReducer is chosen because:
   * - State logic is complex
   * - Multiple actions modify the same state, Centralized and predictable state updates
   */
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();

  return (
    <div className="app-container">
      <h2>Todo List using useReducer</h2>

      <TodoInput onAdd={addTodo} />

      <Box
        sx={{
          width: "100%",
          maxWidth: 360,
          bgcolor: "white",
          color: "black",
          p: 2,
          borderRadius: 2,
          ml: 3,
        }}
      >
        <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      </Box>
    </div>
  );
};

export default TodoApp;
