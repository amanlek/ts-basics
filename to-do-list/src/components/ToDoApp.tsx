import { useReducer, useState } from "react";
import { todoReducer } from "../reducers/todoReducer";
import type { Todo } from "../types/todo.types";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";

import ListIcon from "@mui/icons-material/List";

import {Box, List, ListItem, ListItemText, Checkbox} from "@mui/material";

const TodoApp = () => {
  /**
   * useReducer is chosen because:
   * - State logic is complex
   * - Multiple actions modify the same state, Centralized and predictable state updates
   */
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [text, setText] = useState("");

  const addTodo = () => {
    if (!text.trim()) return;

    dispatch({ type: "ADD", payload: text });
    setText("");
  };

  return (
    <div className="app-container">
      <h2>Todo List using useReducer</h2>

      <input
        type="text"
        value={text}
        placeholder="Enter todo"
        onChange={e => setText(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>

      <Box sx={{ width: "100%", maxWidth: 360, bgcolor: "white",color:"black", p: 2, borderRadius: 2, ml:3}}>
        <List>
          {todos.length != 0 && <ListIcon />}
          {todos.map((todo : Todo) => (
            <ListItem key={todo.id}>
              <ListItemText>{todo.text}</ListItemText>
              <Checkbox
                checked={todo.completed}
                onClick={()=>dispatch({ type: "TOGGLE", payload: todo.id })}
              />

              <IconButton
                onClick={()=>dispatch({ type: "DELETE", payload: todo.id })}   
                aria-label="delete"
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </div>
  );
};

export default TodoApp;



{/* <ul>
        {todos.map((todo: Todo) => (
          <li key={todo.id}>
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
              onClick={() =>
                dispatch({ type: "TOGGLE", payload: todo.id })
              }
            >
              {todo.text}
            </span>

            <button
              onClick={() =>
                dispatch({ type: "DELETE", payload: todo.id })
              }
            >
            </button>
          </li>
        ))} 
      </ul> */}