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

      {isLoggedIn && (
        <Menu.Item key="dashboard">
          <Link to="/dashboard/profile">Dashboard</Link>
        </Menu.Item>
      )}

      <Menu.Item key="auth" style={{ marginLeft: "auto" }}>

        {!isLoggedIn ? (
          <Link to="/login">Login</Link>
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
