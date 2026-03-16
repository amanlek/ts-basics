import { Link } from "react-router-dom";
import { Menu, Button } from "antd";

type Props = {
  isLoggedIn: boolean;
  logout: () => void;
};
const Navbar = ({ isLoggedIn, logout }: Props) => {
  return (
    <Menu mode="horizontal">
      <Menu.Item key="home">
        <Link to="/">Home</Link>
      </Menu.Item>

      <Menu.Item key="about">
        <Link to="/about">About</Link>
      </Menu.Item>

      {isLoggedIn? (<Menu.Item key="user">
        <Link to="/user">User</Link>
      </Menu.Item>):""}


      <Menu.Item key="auth" style={{ marginLeft: "auto" }}>
        {!isLoggedIn ? (
          <Link to="/login">
            <Button type="primary">Login</Button>
          </Link>
        ) : (
          <Button type="primary" onClick={logout}>
            Logout
          </Button>
        )}
      </Menu.Item>
    </Menu>
  );
};

export default Navbar;
