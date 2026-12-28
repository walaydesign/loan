import { DateField, List, ShowButton, useTable } from "@refinedev/antd";
import { type BaseRecord, useMany } from "@refinedev/core";
import { Space, Form, Button, Input, Table, DatePicker, Select } from "antd";

// Define data types
interface IProcessing {
  id: number;
  orderId: string; // Order No.
  caseId: string; // Case No.
  joint: string; // Joint Credit Check
  applicant: string; // Applicant Name
  applicantId: string; // Applicant ID
  state: string; // Case Status
}

const CustomIcon = () => (
  <img
    src={`data:image/svg+xml;utf8,<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11.293 4.29303C11.6835 3.90251 12.3165 3.90251 12.707 4.29303L19.707 11.293C19.7548 11.3408 19.7976 11.3936 19.835 11.4503C19.8597 11.4877 19.8812 11.5267 19.9004 11.5665C19.9222 11.6117 19.9412 11.6584 19.9561 11.7071C19.9623 11.7274 19.9668 11.748 19.9717 11.7686C19.9893 11.843 20 11.9203 20 12.0001C20 12.0831 19.9878 12.1632 19.9688 12.2403C19.9646 12.2572 19.9611 12.2743 19.9561 12.2911C19.9421 12.337 19.9244 12.3811 19.9043 12.4239C19.8833 12.4686 19.859 12.5119 19.8311 12.5538C19.8185 12.5726 19.8048 12.5905 19.791 12.6085C19.7649 12.6423 19.738 12.6761 19.707 12.7071L12.707 19.7071C12.3165 20.0976 11.6835 20.0975 11.293 19.7071C10.9024 19.3166 10.9025 18.6836 11.293 18.293L16.5859 13.0001H5C4.44775 13.0001 4.00005 12.5523 4 12.0001C4 11.4478 4.44772 11.0001 5 11.0001H16.5859L11.293 5.70709C10.9024 5.31657 10.9025 4.68356 11.293 4.29303Z" fill="black"/>
</svg>`}
  />
);

const mockData: IProcessing[] = [
  { id: 1,  orderId: "ORD-2024-0001", caseId: "C-2024-0001", joint: "Yes", applicant: "James Chen",   applicantId: "A123456789", state: "Under Review" },
  { id: 2,  orderId: "ORD-2024-0002", caseId: "C-2024-0002", joint: "No",  applicant: "Emily Wang",   applicantId: "B234567890", state: "Pending Supplement" },
  { id: 3,  orderId: "ORD-2024-0003", caseId: "C-2024-0003", joint: "Yes", applicant: "Michael Lin",  applicantId: "C345678901", state: "Draft" },
  { id: 4,  orderId: "ORD-2024-0004", caseId: "C-2024-0004", joint: "No",  applicant: "Sarah Liu",    applicantId: "D456789012", state: "Approved" },
  { id: 5,  orderId: "ORD-2024-0005", caseId: "C-2024-0005", joint: "Yes", applicant: "David Chang",  applicantId: "E567890123", state: "Under Review" },
  { id: 6,  orderId: "ORD-2024-0006", caseId: "C-2024-0006", joint: "No",  applicant: "Amy Huang",    applicantId: "F678901234", state: "Supplemental Guarantee" },
  { id: 7,  orderId: "ORD-2024-0007", caseId: "C-2024-0007", joint: "Yes", applicant: "Kevin Wu",     applicantId: "G789012345", state: "Pending Supplement" },
  { id: 8,  orderId: "ORD-2024-0008", caseId: "C-2024-0008", joint: "No",  applicant: "Jessica Tsai", applicantId: "H890123456", state: "Draft" },
  { id: 9,  orderId: "ORD-2024-0009", caseId: "C-2024-0009", joint: "Yes", applicant: "Brian Lee",    applicantId: "I901234567", state: "Approved" },
  { id: 10, orderId: "ORD-2024-0010", caseId: "C-2024-0010", joint: "No",  applicant: "Nancy Ho",     applicantId: "J012345678", state: "Under Review" },
  { id: 11, orderId: "ORD-2024-0011", caseId: "C-2024-0011", joint: "Yes", applicant: "Peter Cheng",  applicantId: "K123456780", state: "Rejected" },
  { id: 12, orderId: "ORD-2024-0012", caseId: "C-2024-0012", joint: "No",  applicant: "Linda Yang",   applicantId: "L234567891", state: "Draft" },
  { id: 13, orderId: "ORD-2024-0013", caseId: "C-2024-0013", joint: "Yes", applicant: "Tom Hsu",      applicantId: "M345678902", state: "Under Review" },
  { id: 14, orderId: "ORD-2024-0014", caseId: "C-2024-0014", joint: "No",  applicant: "Grace Liao",   applicantId: "N456789013", state: "Approved" },
  { id: 15, orderId: "ORD-2024-0015", caseId: "C-2024-0015", joint: "Yes", applicant: "Steven Kuo",   applicantId: "O567890124", state: "Pending Supplement" },
];

export const ProcessingList = () => {
  const { searchFormProps } = useTable<IProcessing>({
    resource: "posts",
    syncWithLocation: true,
  });

  return (
    <List
      canCreate={true}
      createButtonProps={{
        children: "Add",
      }}
    >
      <Form
        {...searchFormProps}
        layout="inline"
        className="admin-section filter"
        style={{ marginBottom: "16px" }}
      >
        <div className="filter-head">
          <label>Search</label>
          <Button htmlType="submit">Clear</Button>
        </div>
        <div className="filter-content">
          <div className="row">
            <div className="col-md-3">
              <Form.Item name="caseId" className="filter-input">
                <Input placeholder="Order No." />
              </Form.Item>
            </div>
            <div className="col-md-3">
              <Form.Item name="caseId" className="filter-input">
                <Input placeholder="Case No." />
              </Form.Item>
            </div>
            <div className="col-md-3">
              <Form.Item name="applicantId" className="filter-input">
                <Input placeholder="Applicant ID" />
              </Form.Item>
            </div>
            <div className="col-md-3 pe-0">
              <Form.Item name="applicant" className="filter-input">
                <Input placeholder="Applicant Name" />
              </Form.Item>
            </div>
            <div className="col-12">
              <Form.Item>
                <Button type="primary" htmlType="submit" className="btn-submit">
                  Search
                </Button>
              </Form.Item>
            </div>
          </div>
        </div>
      </Form>
      <Table dataSource={mockData} rowKey="id" scroll={{ x: "max-content" }} className="admin-section">
        <Table.Column dataIndex="id" title="No." />
        <Table.Column dataIndex="orderId" title="Order No." />
        <Table.Column dataIndex="caseId" title="Case No." />
        <Table.Column dataIndex="joint" title="Joint Credit Check" />
        <Table.Column dataIndex="applicant" title="Applicant" />
        <Table.Column dataIndex="applicantId" title="Applicant ID" />
        <Table.Column
          title={"Status"}
          render={() => (
            <Space>
              <Form.Item name={"state"}>
                <Select
                  placeholder="Please select"
                  options={[
                    { value: "state-1", label: "Draft" },
                    { value: "state-2", label: "Under Review" },
                    { value: "state-3", label: "Pending Supplement" },
                    { value: "state-4", label: "Supplemental Guarantee" },
                  ]}
                />
              </Form.Item>
            </Space>
          )}
        />
        <Table.Column
          title={"Details"}
          dataIndex="actions"
          render={(_, record: BaseRecord) => (
            <Space>
              <ShowButton
                hideText
                size="small"
                recordItemId={record.id}
                icon={<CustomIcon />}
              />
            </Space>
          )}
        />
      </Table>
    </List>
  );
};
