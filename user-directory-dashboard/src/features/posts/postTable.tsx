import { Table, Card, Typography, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { Post } from "@/types/post";

const { Title } = Typography;

interface postTableProps {
  posts: Post[];
  loading?: boolean;
}

const PostTable = ({ posts, loading }: postTableProps) => {
  const columns: ColumnsType<Post> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      align: "center",
    },
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (title: string) => <strong>{title}</strong>,
    },
    {
      title: "Body",
      dataIndex: "body",
      key: "body",
      render: (body: string) => (
        <Tag color="blue">
          {body.length > 60 ? body.substring(0, 60) + "..." : body}
        </Tag>
      ),
    },
    {
      title: "Views",
      dataIndex: "views",
      key: "views",
    },
  ];
  return (
    <Card
      style={{
        margin: "40px",
        borderRadius: "20px",
        width: "90%",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <Title level={3} style={{ marginBottom: 20 }}>
        Posts Dashboard
      </Title>

      <Table
      
        rowKey="id"
        columns={columns}
        dataSource={posts}
        loading={loading}
        pagination={{ pageSize: 8 }}
        bordered
        className="styled-table"
      />
    </Card>
  );
};

export default PostTable;
