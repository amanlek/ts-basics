import { List, Button, Tag } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import type { Task } from "./task";
import React from "react";

interface Props {
  task: Task;
  deleteTask: (id: number) => void;
}

const TaskItem = React.memo(function TaskItem({ task, deleteTask }: Props) {
  console.log("TaskItem Rendered:", task.title);

  return (
    <List.Item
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
