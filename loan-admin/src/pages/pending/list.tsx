import { List, useTable } from "@refinedev/antd";
import { Space, Table, Select } from "antd";

interface IPending {
  id: number;
  orderId: string;
  caseId: string;
  applicant: string;
  applicantId: string;
  state: string;
}

const mockData: IPending[] = [
  { id: 1,  orderId: "ORD-2024-0031", caseId: "C-2024-0031", applicant: "James Chen",    applicantId: "A123456789", state: "Pending Supplement" },
  { id: 2,  orderId: "ORD-2024-0032", caseId: "C-2024-0032", applicant: "Emily Wang",    applicantId: "B234567890", state: "Pending Supplement" },
  { id: 3,  orderId: "ORD-2024-0033", caseId: "C-2024-0033", applicant: "Michael Lin",   applicantId: "C345678901", state: "Pending Supplement" },
  { id: 4,  orderId: "ORD-2024-0034", caseId: "C-2024-0034", applicant: "Sarah Liu",     applicantId: "D456789012", state: "Pending Supplement" },
  { id: 5,  orderId: "ORD-2024-0035", caseId: "C-2024-0035", applicant: "David Chang",   applicantId: "E567890123", state: "Pending Supplement" },
  { id: 6,  orderId: "ORD-2024-0036", caseId: "C-2024-0036", applicant: "Amy Huang",     applicantId: "F678901234", state: "Pending Supplement" },
  { id: 7,  orderId: "ORD-2024-0037", caseId: "C-2024-0037", applicant: "Kevin Wu",      applicantId: "G789012345", state: "Pending Supplement" },
  { id: 8,  orderId: "ORD-2024-0038", caseId: "C-2024-0038", applicant: "Jessica Tsai",  applicantId: "H890123456", state: "Pending Supplement" },
  { id: 9,  orderId: "ORD-2024-0039", caseId: "C-2024-0039", applicant: "Brian Lee",     applicantId: "I901234567", state: "Pending Supplement" },
  { id: 10, orderId: "ORD-2024-0040", caseId: "C-2024-0040", applicant: "Nancy Ho",      applicantId: "J012345678", state: "Pending Supplement" },
  { id: 11, orderId: "ORD-2024-0041", caseId: "C-2024-0041", applicant: "Peter Cheng",   applicantId: "K123456780", state: "Pending Supplement" },
  { id: 12, orderId: "ORD-2024-0042", caseId: "C-2024-0042", applicant: "Linda Yang",    applicantId: "L234567891", state: "Pending Supplement" },
  { id: 13, orderId: "ORD-2024-0043", caseId: "C-2024-0043", applicant: "Tom Hsu",       applicantId: "M345678902", state: "Pending Supplement" },
  { id: 14, orderId: "ORD-2024-0044", caseId: "C-2024-0044", applicant: "Grace Liao",    applicantId: "N456789013", state: "Pending Supplement" },
  { id: 15, orderId: "ORD-2024-0045", caseId: "C-2024-0045", applicant: "Steven Kuo",    applicantId: "O567890124", state: "Pending Supplement" },
];

export const PendingList = () => {
  const { } = useTable<IPending>({ resource: "posts", syncWithLocation: true });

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
