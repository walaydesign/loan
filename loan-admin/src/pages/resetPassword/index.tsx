import { Form, Input, Button, Card } from "antd";

export const ResetPassword = () => {
  const onFinish = (values: any) => {
    console.log("reset password", values);
  };

  return (
    <div className="admin-wrap">
      <Card title="Set New Password" className="admin-card admin-card--password">
        <Form onFinish={onFinish}>
          <Form.Item name="password" label="New Password">
            <Input.Password placeholder="Enter new password" />
          </Form.Item>

          <Form.Item name="confirmPassword" label="Confirm Password">
            <Input.Password placeholder="Re-enter password" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Update Password
          </Button>
        </Form>
      </Card>
    </div>
  );
};
