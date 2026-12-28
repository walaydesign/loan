import {
  DateField,
  List,
  useTable,
} from "@refinedev/antd";
import { Form, Button, Table, DatePicker } from "antd";

// Define data types
interface IDisbursement {
  id: number;
  orderId: string;
  caseId: string;
  applicant: string;
  price: number;
  installment: number;
  period: number;
  actualAmount: number;
  disbursementDate: string;
}

const mockData: IDisbursement[] = [
  { id: 1,  orderId: "ORD-2024-0001", caseId: "C-2024-0001", applicant: "James Chen",    price: 500000,  installment: 15000, period: 36, actualAmount: 498000, disbursementDate: "05/01/2024" },
  { id: 2,  orderId: "ORD-2024-0002", caseId: "C-2024-0002", applicant: "Emily Wang",    price: 300000,  installment: 9500,  period: 36, actualAmount: 298500, disbursementDate: "08/01/2024" },
  { id: 3,  orderId: "ORD-2024-0003", caseId: "C-2024-0003", applicant: "Michael Lin",   price: 800000,  installment: 22000, period: 48, actualAmount: 796000, disbursementDate: "10/01/2024" },
  { id: 4,  orderId: "ORD-2024-0004", caseId: "C-2024-0004", applicant: "Sarah Liu",     price: 200000,  installment: 6800,  period: 24, actualAmount: 199000, disbursementDate: "12/01/2024" },
  { id: 5,  orderId: "ORD-2024-0005", caseId: "C-2024-0005", applicant: "David Chang",   price: 1000000, installment: 28000, period: 60, actualAmount: 996000, disbursementDate: "15/01/2024" },
  { id: 6,  orderId: "ORD-2024-0006", caseId: "C-2024-0006", applicant: "Amy Huang",     price: 450000,  installment: 13500, period: 36, actualAmount: 448000, disbursementDate: "18/01/2024" },
  { id: 7,  orderId: "ORD-2024-0007", caseId: "C-2024-0007", applicant: "Kevin Wu",      price: 600000,  installment: 17000, period: 48, actualAmount: 597000, disbursementDate: "20/01/2024" },
  { id: 8,  orderId: "ORD-2024-0008", caseId: "C-2024-0008", applicant: "Jessica Tsai",  price: 250000,  installment: 8200,  period: 24, actualAmount: 249000, disbursementDate: "22/01/2024" },
  { id: 9,  orderId: "ORD-2024-0009", caseId: "C-2024-0009", applicant: "Brian Lee",     price: 750000,  installment: 21000, period: 36, actualAmount: 746000, disbursementDate: "25/01/2024" },
  { id: 10, orderId: "ORD-2024-0010", caseId: "C-2024-0010", applicant: "Nancy Ho",      price: 320000,  installment: 10200, period: 24, actualAmount: 319000, disbursementDate: "28/01/2024" },
  { id: 11, orderId: "ORD-2024-0011", caseId: "C-2024-0011", applicant: "Peter Cheng",   price: 550000,  installment: 15800, period: 48, actualAmount: 547000, disbursementDate: "01/02/2024" },
  { id: 12, orderId: "ORD-2024-0012", caseId: "C-2024-0012", applicant: "Linda Yang",    price: 180000,  installment: 6200,  period: 24, actualAmount: 179000, disbursementDate: "03/02/2024" },
  { id: 13, orderId: "ORD-2024-0013", caseId: "C-2024-0013", applicant: "Tom Hsu",       price: 900000,  installment: 25000, period: 60, actualAmount: 896000, disbursementDate: "05/02/2024" },
  { id: 14, orderId: "ORD-2024-0014", caseId: "C-2024-0014", applicant: "Grace Liao",    price: 400000,  installment: 12500, period: 36, actualAmount: 398000, disbursementDate: "08/02/2024" },
  { id: 15, orderId: "ORD-2024-0015", caseId: "C-2024-0015", applicant: "Steven Kuo",    price: 650000,  installment: 18500, period: 48, actualAmount: 647000, disbursementDate: "10/02/2024" },
];

export const BlogPostList = () => {
  const { searchFormProps } = useTable<IDisbursement>({
    syncWithLocation: true,
  });

  return (
    <List canCreate={false}>
      <Form
        {...searchFormProps}
        layout="inline"
        className="admin-section filter filter--disburse"
        style={{ marginBottom: "16px" }}
      >
        <label>Disbursement Date</label>
        <div className="filter-content">
          <Form.Item name="disbursementStart" className="filter-input">
            <DatePicker placeholder="DD/MM/YYYY" />
          </Form.Item>
          <Form.Item name="disbursementEnd" className="filter-input">
            <DatePicker placeholder="DD/MM/YYYY" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" className="btn-submit">
              Search
            </Button>
          </Form.Item>
        </div>
      </Form>
      <Table dataSource={mockData} rowKey="id" scroll={{ x: "max-content" }} className="admin-section">
        <Table.Column dataIndex="id" title="No." />
        <Table.Column dataIndex="orderId" title="Order No." />
        <Table.Column dataIndex="caseId" title="Case No." />
        <Table.Column dataIndex="applicant" title="Applicant" />
        <Table.Column dataIndex="price" title="Loan Amount" />
        <Table.Column dataIndex="installment" title="Installment" />
        <Table.Column dataIndex="period" title="Term" />
        <Table.Column dataIndex="actualAmount" title="Actual Disbursement" />
        <Table.Column
          dataIndex="disbursementDate"
          title="Disbursement Date"
          render={(value) => <DateField value={value} format="DD/MM/YYYY" />}
        />
      </Table>
    </List>
  );
};
