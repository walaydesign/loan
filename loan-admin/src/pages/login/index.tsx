import { useLogin } from "@refinedev/core";
import { Form, Input, Button, Card } from "antd";
import { Link } from "react-router-dom";

export const Login = () => {
  const { mutate: login } = useLogin();

  const onFinish = (values: any) => {
    login(values);
  };

  return (
    <div className="admin-wrap">
      <Card title="Loan Management System Login" className="admin-card">
        <Form
          layout="vertical"
          initialValues={{
            email: "demo@refine.dev",
            password: "demodemo",
          }}
          onFinish={onFinish}
        >
          <Form.Item name="email" label="Account">
            <Input placeholder="Enter account" />
          </Form.Item>

          <Form.Item name="password" label="Password">
            <Input.Password placeholder="Enter password" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Login
          </Button>

          <Link to="/forgot-password" className="forget-password">
            Forgot password?
          </Link>
        </Form>
      </Card>
    </div>
  );
};
