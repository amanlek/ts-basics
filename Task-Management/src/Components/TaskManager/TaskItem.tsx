import { List, Button, Tag } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import type { Task } from "./task";
import React from "react";
import { useNavigate } from "react-router-dom";

interface Props {
  task: Task;
  deleteTask: (id: number) => void;
}

const TaskItem = React.memo(function TaskItem({ task, deleteTask }: Props) {
  console.log("TaskItem Rendered:", task.title);

  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/task/${task.id}`);
  };

  return (
    <List.Item
      onClick={handleClick}
      style={{ cursor: "pointer" }}
      actions={[
        <Button
          danger
          icon={<DeleteOutlined />}
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </Button>,
      ]}
    >
      <List.Item.Meta
        title={
          <>
            {task.title}
            {task.important && <Tag color="red">Important</Tag>}
          </>
        }
        description={`Due: ${task.date?.format("DD MMM YYYY")}`}
      />
    </List.Item>
  );
});

export default TaskItem;
