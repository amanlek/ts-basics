import type { Todo } from "./todo.types";
import TodoItem from "./TodoItem";
import ListIcon from "@mui/icons-material/List";
import { Box, List} from "@mui/material";

interface Props {
  todos: Todo[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoList = ({todos, onToggle, onDelete}: Props) => {
  return (
    <div>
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
        <List>
          {todos.length != 0 && <ListIcon />}

          {todos.map((todo) => (
            <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={onToggle}
                onDelete={onDelete}
            />
          ))}
        </List>
      </Box>
    </div>
  );
};

export default TodoList;
