import { useNavigate } from "react-router-dom";
import { Card, Button } from "antd";

type Props = {
  login: () => void;
};

const Login = ({ login }: Props) => {
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate("/dashboard/profile");
  };
  return (
    <Card title="Login" style={{ width: 300, margin: "100px auto" }}>

      <Button type="primary" block onClick={handleLogin}>
        Login
      </Button>

    </Card>
  );
};

export default Login;
