import { Link, useLocation } from "react-router-dom";
import { Menu } from "antd";
import {
  UserOutlined,
  PlusOutlined,
  FileTextOutlined,
} from "@ant-design/icons";

const Navbar = () => {
  const location = useLocation();

  // 🔥 Dynamic menu items
  const menuItems = [
    {
      key: "/",
      label: <Link to="/">Users</Link>,
      icon: <UserOutlined />,
    },
    {
      key: "/add-user",
      label: <Link to="/add-user">Add User</Link>,
      icon: <PlusOutlined />,
    },
    {
      key: "/posts",
      label: <Link to="/posts">Posts</Link>,
      icon: <FileTextOutlined />,
    },
  ];

  return (
    <div
      style={{
        position: "fixed",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        top: 0,
        width: "100%",
        zIndex: 1000,
        background: "#fff",
      }}
    >
      <Menu
        mode="horizontal"
        selectedKeys={[location.pathname]}
        items={menuItems}
        style={{
          display: "flex",
          justifyContent: "center",
          fontWeight: 500,
          backgroundColor: "rgba(58, 53, 53, 0.1)",
        }}
      />
    </div>
  );
};

export default Navbar;
