import { Card, Form, Input, Button } from "antd";

export const ForgotPassword = () => {
  const onFinish = (values: any) => {
    console.log(values);
  };

  return (
    <div className="admin-wrap">
      <Card title="Reset Password" className="admin-card admin-card--password">
        <Form onFinish={onFinish}>
          <Form.Item name="email" label="Email">
            <Input placeholder="Enter registered email" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Send Reset Link
          </Button>
        </Form>
      </Card>
    </div>
  );
};