import { Card, Tag, Space } from "antd";
import { MailOutlined, PhoneOutlined, UserOutlined } from "@ant-design/icons";
import type { User } from "@/types/user";

interface UserCardProps {
  user: User;
}

const { Meta } = Card;

const UserCard = ({ user }: UserCardProps) => {
  return (
    <Card
      style={{ width: 320, margin: "12px" }}
      hoverable
    >
      <Meta
        avatar={<UserOutlined style={{ fontSize: 24 }} />}
        title={`${user.firstName} ${user.lastName}`}
        description={`Username: ${user.username}`}
      />

      <Space direction="vertical" style={{ marginTop: 12 }}>
        <div>
          <MailOutlined /> {user.email}
        </div>

        <div>
          <PhoneOutlined /> {user.phone}
        </div>

        <div>
          Age: <Tag color="blue">{user.age}</Tag>
          Gender: <Tag color="purple">{user.gender}</Tag>
        </div>

        <div>
          Role: <Tag color="green">{user.role}</Tag>
        </div>
      </Space>
    </Card>
  );
};

export default UserCard;