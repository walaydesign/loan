import { List, useTable } from "@refinedev/antd";
import { Form, Button, Space, Table, Select } from "antd";

interface ISupplement {
  id: number;
  orderId: string;
  caseId: string;
  applicant: string;
  applicantId: string;
  state: string;
}

const mockData: ISupplement[] = [
  { id: 1,  orderId: "ORD-2024-0016", caseId: "C-2024-0016", applicant: "James Chen",    applicantId: "A123456789", state: "Supplemental Guarantee" },
  { id: 2,  orderId: "ORD-2024-0017", caseId: "C-2024-0017", applicant: "Emily Wang",    applicantId: "B234567890", state: "Pending Supplement" },
  { id: 3,  orderId: "ORD-2024-0018", caseId: "C-2024-0018", applicant: "Michael Lin",   applicantId: "C345678901", state: "Supplemental Guarantee" },
  { id: 4,  orderId: "ORD-2024-0019", caseId: "C-2024-0019", applicant: "Sarah Liu",     applicantId: "D456789012", state: "Pending Supplement" },
  { id: 5,  orderId: "ORD-2024-0020", caseId: "C-2024-0020", applicant: "David Chang",   applicantId: "E567890123", state: "Under Review" },
  { id: 6,  orderId: "ORD-2024-0021", caseId: "C-2024-0021", applicant: "Amy Huang",     applicantId: "F678901234", state: "Supplemental Guarantee" },
  { id: 7,  orderId: "ORD-2024-0022", caseId: "C-2024-0022", applicant: "Kevin Wu",      applicantId: "G789012345", state: "Pending Supplement" },
  { id: 8,  orderId: "ORD-2024-0023", caseId: "C-2024-0023", applicant: "Jessica Tsai",  applicantId: "H890123456", state: "Under Review" },
  { id: 9,  orderId: "ORD-2024-0024", caseId: "C-2024-0024", applicant: "Brian Lee",     applicantId: "I901234567", state: "Supplemental Guarantee" },
  { id: 10, orderId: "ORD-2024-0025", caseId: "C-2024-0025", applicant: "Nancy Ho",      applicantId: "J012345678", state: "Pending Supplement" },
  { id: 11, orderId: "ORD-2024-0026", caseId: "C-2024-0026", applicant: "Peter Cheng",   applicantId: "K123456780", state: "Supplemental Guarantee" },
  { id: 12, orderId: "ORD-2024-0027", caseId: "C-2024-0027", applicant: "Linda Yang",    applicantId: "L234567891", state: "Under Review" },
  { id: 13, orderId: "ORD-2024-0028", caseId: "C-2024-0028", applicant: "Tom Hsu",       applicantId: "M345678902", state: "Supplemental Guarantee" },
  { id: 14, orderId: "ORD-2024-0029", caseId: "C-2024-0029", applicant: "Grace Liao",    applicantId: "N456789013", state: "Pending Supplement" },
  { id: 15, orderId: "ORD-2024-0030", caseId: "C-2024-0030", applicant: "Steven Kuo",    applicantId: "O567890124", state: "Supplemental Guarantee" },
];

export const SupplementList = () => {
  const { } = useTable<ISupplement>({ resource: "posts", syncWithLocation: true });

  return (
    <List canCreate={false}>
      <Table dataSource={mockData} rowKey="id" scroll={{ x: "max-content" }} className="admin-section">
        <Table.Column dataIndex="id" title="No." />
        <Table.Column dataIndex="orderId" title="Order No." />
        <Table.Column dataIndex="caseId" title="Case No." />
        <Table.Column dataIndex="applicant" title="Applicant" />
        <Table.Column dataIndex="applicantId" title="Applicant ID" />
        <Table.Column
          title={"Status"}
          dataIndex="state"
          render={(value: string) => (
            <Space>
              <Select
                value={value}
                style={{ width: 180 }}
                options={[
                  { value: "Draft", label: "Draft" },
                  { value: "Under Review", label: "Under Review" },
                  { value: "Pending Supplement", label: "Pending Supplement" },
                  { value: "Supplemental Guarantee", label: "Supplemental Guarantee" },
                ]}
              />
            </Space>
          )}
        />
      </Table>
    </List>
  );
};
