import { Link } from "react-router-dom";
import { Menu } from "antd";

const Navbar = () => {
  return (
    <Menu mode="horizontal">
      <Menu.Item key="users">
        <Link to="/">Users</Link>
      </Menu.Item>

      <Menu.Item key="addUser">
        <Link to="/add-user">Add User</Link>
      </Menu.Item>

      <Menu.Item key="posts">
        <Link to="/posts">Posts</Link>
      </Menu.Item>
    </Menu>
  );
};

export default Navbar;