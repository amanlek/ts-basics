import { Table, Card, Tag, Tooltip } from "antd";
import type { ColumnsType } from "antd/es/table";
import type { Post } from "@/types/post";

interface postTableProps {
  posts: Post[];
  loading?: boolean;
  limit: number;
  page: number;
  total: number;
  onPageChange: (page: number) => void;
}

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
      <Tooltip title={body}>
        <Tag color="blue">
          {body.length > 60 ? body.substring(0, 60) + "..." : body}
        </Tag>
      </Tooltip>
    ),
  },
  {
    title: "Views",
    dataIndex: "views",
    key: "views",
  },
];

const PostTable = ({
  limit,
  posts,
  loading,
  page,
  total,
  onPageChange,
}: postTableProps) => {
  return (
    <Card
      style={{
        margin: "24px auto",
        borderRadius: "12px",
        maxWidth: 1200,
      }}
    >
      <Table
        rowKey="id"
        columns={columns}
        dataSource={posts}
        loading={loading}
        pagination={{
          current: page,
          pageSize: limit,
          total: total,
          onChange: (page) => onPageChange(page),
          showSizeChanger: false,
        }}
        bordered
        className="styled-table"
      />
    </Card>
  );
};

export default PostTable;
