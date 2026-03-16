import { Form, Input, InputNumber, Button, message, Card } from "antd";
import { addUser } from "@/api/userApi";

const AddUserPage = () => {
  const [form] = Form.useForm();

  type AddUserForm = {
  firstName: string;
  lastName: string;
  age: number;
};

  const onFinish = async (values: AddUserForm) => {
   
      const res = await addUser(values);
      message.success("User added successfully!");
      console.log(res);

      form.resetFields();
    
  };

  return (
    <Card title="Add New User" style={{ maxWidth: 500, margin: "auto" }}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        
        <Form.Item
          label="First Name"
          name="firstName"
          rules={[{ required: true, message: "Please enter first name" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Last Name"
          name="lastName"
          rules={[{ required: true, message: "Please enter last name" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Age"
          name="age"
          rules={[{ required: true, message: "Please enter age" }]}
        >
          <InputNumber style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Add User
          </Button>
        </Form.Item>

      </Form>
    </Card>
  );
};

export default AddUserPage;