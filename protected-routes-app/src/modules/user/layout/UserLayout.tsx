import { Layout, Menu } from "antd";
import { Link, Outlet } from "react-router-dom";

const { Sider, Content } = Layout;

export default function UserLayout() {

  return (
    <Layout style={{ minHeight: "100vh" }}>

      <Sider>

        <Menu theme="dark" mode="inline">

          <Menu.Item key="1">
            <Link to="profile">Profile</Link>
          </Menu.Item>

          <Menu.Item key="2">
            <Link to="settings">Settings</Link>
          </Menu.Item>

          <Menu.Item key="3">
            <Link to="dashboard">Dashboard</Link>
          </Menu.Item>

        </Menu>

      </Sider>

      <Layout>

        <Content style={{padding:"1%"}}>
          <Outlet />
        </Content>

      </Layout>

    </Layout>
  );
}