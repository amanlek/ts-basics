import { Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { User } from "@/types/user";

interface UsersTableProps {
  users: User[];
  loading?: boolean;
}

const columns: ColumnsType<User> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "First Name",
      dataIndex: "firstName",
      key: "firstName",
    },
    {
      title: "Last Name",
      dataIndex: "lastName",
      key: "lastName",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Age",
      dataIndex: "age",
      key: "age",
      render: (age: number) => (
      <Tag color={age < 30 ? "red" : "green"}>
        {age}
      </Tag>
    ),
    },
  ];
  
const UsersTable = ({ users, loading }: UsersTableProps) => {

  

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={users}
      loading={loading}
      pagination={{ pageSize: 10 }}
    />
  );
};

export default UsersTable;