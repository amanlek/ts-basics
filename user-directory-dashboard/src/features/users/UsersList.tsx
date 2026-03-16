import { Row, Col, Spin, Empty, Typography } from "antd";
import { UserCard } from "@/components/UserCard";
import type { User } from "@/types/user";

const { Title } = Typography;

interface UsersListProps {
  users: User[];
  loading?: boolean;
}

const UsersList = ({ users, loading }: UsersListProps) => {
  if (loading) {
    return (
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!users.length) {
    return <Empty description="No Users Found" />;
  }

  return (
    <div style={{ padding: "20px" }}>
      <Title level={2}>User Directory</Title>

      <Row gutter={[16, 16]}>
        {users.map((user) => (
          <Col key={user.id} xs={24} sm={12} md={8} lg={6}>
            <UserCard user={user} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default UsersList;