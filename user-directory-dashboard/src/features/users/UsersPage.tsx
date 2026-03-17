import useUsers from "@/hooks/useUsers";
import SearchBar from "@/components/Searchbar";
import UsersTable from "./UsersTable";

import { Layout, Typography, Card, Space } from "antd";

const { Title } = Typography;
const { Content } = Layout;

const UsersPage = () => {
  const { users, loading, handleSearch } = useUsers();

  return (
    <Layout style={{ minHeight: "100vh", background: "#f5f5f5" }}>
      <Content style={{ padding: "24px" }}>
        <Card
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            borderRadius: "12px",
          }}
        >
          <Space vertical size="large" style={{ width: "100%" }}>
            <Title level={2} style={{ textAlign: "center" }}>
              User Directory Dashboard
            </Title>
            <SearchBar onSearch={handleSearch} />
            <UsersTable users={users} loading={loading} />
          </Space>
        </Card>
      </Content>
    </Layout>
  );
};

export default UsersPage;
