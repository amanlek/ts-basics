import { useNavigate } from "react-router-dom";
import { Form, Input, Card, Button } from "antd";

type Props = {
  login: () => void;
};

const Login = ({ login }: Props) => {
  const navigate = useNavigate();

  const handleLogin = () => {
    login();
    navigate("/user/profile");
  };
  return (
    <Card title="Login" style={{ width: "40%", margin: "50px auto" }}>
      <Form layout="vertical" onFinish={handleLogin}>

        <Form.Item
          label="User ID"
          name="userId"
          rules={[{ required: true, message: "Please enter your ID" }]}
        >
          <Input placeholder="Enter your ID" />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please enter your password" }]}
        >
          <Input.Password placeholder="Enter your password" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Login
          </Button>
        </Form.Item>

      </Form>
    </Card>
  );
};

export default Login;
