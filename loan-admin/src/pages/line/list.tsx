import {
  DateField,
  DeleteButton,
  EditButton,
  List,
  MarkdownField,
  ShowButton,
  useTable,
} from "@refinedev/antd";
import { type BaseRecord, useMany } from "@refinedev/core";
import {
  Form,
  Button,
  Input,
  Space,
  Upload,
  Card, Typography,
  Table,
  DatePicker,
  Switch,
  Select,
} from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  UploadOutlined,
} from "@ant-design/icons";
const { Text } = Typography;

// Define data types
interface IPending {
  id: number;
  orderId: string; // Order No.
  caseId: string; // Case No.
  applicant: string; // Applicant
  applicantId: string; // Applicant ID
  state: string; // State
}

export const Line = () => {
  const { tableProps } = useTable<IPending>({
    resource: "posts", // Temporary API
    syncWithLocation: true,
  });

  const [form] = Form.useForm();

  return (
    <List canCreate={false}>
      <div className="admin-section">
        <div className="push">
          <div className="row">
            <div className="col-md-6">
              <div className="push-title">
                <h2>Line Payment Push Notification</h2>
                <Switch
                  checkedChildren="On"
                  unCheckedChildren="Off"
                  defaultChecked
                />
              </div>
              <Form.Item label={"Push Time"} name={"payPushTime"}>
                <Select
                  placeholder="Please select"
                  options={[
                    { value: "before1day", label: "1 Day Before" },
                    { value: "before3days", label: "3 Days Before" },
                  ]}
                />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <div className="push-title">
                <h2>Repayment Reminder Push Notification</h2>
                <Switch
                  checkedChildren="On"
                  unCheckedChildren="Off"
                  defaultChecked
                />
              </div>
              <Form.Item label={"Push Time"} name={"returnPushTime"}>
                <Select
                  placeholder="Please select"
                  options={[
                    { value: "before1day", label: "1 Day Before" },
                    { value: "before3days", label: "3 Days Before" },
                  ]}
                />
              </Form.Item>
            </div>
          </div>
        </div>
        <Card title="Image Link Management">
          <Form
            form={form}
            layout="vertical"
            onFinish={(values) => console.log(values)}
            className="line-pic"
          >
            <Form.List name="lineItems">
              {(fields, { add, remove, move }) => (
                <>
                  {fields.map(({ key, name, ...restField }, index) => (
                    <Card
                      key={key}
                      size="small"
                      style={{ marginBottom: 16, background: "#fafafa" }}
                      title={`Image Item ${index + 1}`}
                      extra={
                        <Space>
                          {/* 3. Reorder button */}
                          <Button
                            icon={<ArrowUpOutlined />}
                            disabled={index === 0}
                            onClick={() => move(index, index - 1)}
                            className="btn-icon"
                          />
                          <Button
                            icon={<ArrowDownOutlined />}
                            disabled={index === fields.length - 1}
                            onClick={() => move(index, index + 1)}
                            className="btn-icon"
                          />
                          {/* 3. Delete button */}
                          <Button
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() => remove(name)}
                            className="btn-icon"
                          />
                        </Space>
                      }
                    >
                      <div
                        style={{
                          display: "flex",
                          gap: "20px",
                          alignItems: "flex-start",
                        }}
                      >
                        {/* 1. Upload & thumbnail preview */}
                        <Form.Item
                          {...restField}
                          name={[name, "image"]}
                          label="Upload Image"
                        >
                          <Upload
                            listType="picture-card"
                            maxCount={1}
                            beforeUpload={() => false} // For static testing, prevent auto-upload
                          >
                            <div>
                              <PlusOutlined />
                              <div>Upload</div>
                            </div>
                          </Upload>
                        </Form.Item>

                        {/* 1. Link field */}
                        <div style={{ flex: 1 }}>
                          <Form.Item
                            {...restField}
                            name={[name, "link"]}
                            label="Corresponding Link"
                            rules={[{ required: true, message: "Please enter a link" }]}
                          >
                            <Input placeholder="https://..." />
                          </Form.Item>
                        </div>
                      </div>
                    </Card>
                  ))}

                  {/* 2. Auto-add button below */}
                  <Form.Item>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                    >
                      Add Image Item
                    </Button>
                  </Form.Item>
                </>
              )}
            </Form.List>

            <Form.Item>
              <Button type="primary" htmlType="submit" className="btn-save">
                Save All Settings
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>
    </List>
  );
};
