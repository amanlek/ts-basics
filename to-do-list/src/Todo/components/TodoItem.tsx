import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import {  ListItem, ListItemText, Checkbox } from "@mui/material";
import type { Todo } from "./todo.types";


interface Props {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoItem = ({ todo, onToggle, onDelete }: Props) => {
  return (
    <ListItem key={todo.id}>
              <ListItemText>{todo.text}</ListItemText>
              <Checkbox
                checked={todo.completed}
                onClick={() => onToggle(todo.id)}
              />

              <IconButton
                onClick={() => onDelete(todo.id)}
                aria-label="delete"
                color="error"
              >
                <DeleteIcon />
              </IconButton>
            </ListItem>
  )
}

export default TodoItem
