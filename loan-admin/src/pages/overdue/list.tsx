import { List, useTable } from "@refinedev/antd";
import React, { useState } from "react";
import { CrudFilters } from "@refinedev/core";
import {
  Form,
  Button,
  Input,
  Space,
  Table,
  Select,
  Modal,
  Descriptions,
  Checkbox,
} from "antd";

const { TextArea } = Input;

// Define data types
interface IOverdue {
  id: number;
  caseId: string; // Case No.
  name: string; // Name
  period: number; // Total Term
  installment: number; // Installment Amount
  amount: number; // Loan Amount
  overdueDay: number; // Overdue Days
  overduePeriod: number; // Overdue Term(s)
}

const CustomIcon = () => (
  <img
    src={`data:image/svg+xml;utf8,<svg id="fi_3324709" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><path d="m420.879 0h-319.343c-14.888 0-27 12.112-27 27v37.821h-16.065c-8.284 0-15 6.716-15 15s6.716 15 15 15h16.065v58.089h-16.065c-8.284 0-15 6.716-15 15s6.716 15 15 15h16.065v58.09h-16.065c-8.284 0-15 6.716-15 15s6.716 15 15 15h16.065v58.09h-16.065c-8.284 0-15 6.716-15 15s6.716 15 15 15h16.065v58.089h-16.065c-8.284 0-15 6.716-15 15s6.716 15 15 15h16.065v37.821c0 14.888 12.112 27 27 27h319.343c26.274 0 47.65-21.375 47.65-47.65v-416.7c0-26.275-21.375-47.65-47.65-47.65zm17.65 464.35c0 9.732-7.917 17.65-17.65 17.65h-316.343v-34.821h16.065c8.284 0 15-6.716 15-15s-6.716-15-15-15h-16.065v-58.089h16.065c8.284 0 15-6.716 15-15s-6.716-15-15-15h-16.065v-58.09h16.065c8.284 0 15-6.716 15-15s-6.716-15-15-15h-16.065v-58.09h16.065c8.284 0 15-6.716 15-15s-6.716-15-15-15h-16.065v-58.089h16.065c8.284 0 15-6.716 15-15s-6.716-15-15-15h-16.065v-34.821h316.343c9.732 0 17.65 7.917 17.65 17.65z"></path><path d="m378.563 417.179h-71.554c-8.284 0-15 6.716-15 15s6.716 15 15 15h71.554c8.284 0 15-6.716 15-15s-6.716-15-15-15z"></path><path d="m378.563 64.821h-183.356c-8.284 0-15 6.716-15 15v81.392c0 8.284 6.716 15 15 15h183.356c8.284 0 15-6.716 15-15v-81.392c0-8.284-6.716-15-15-15zm-15 81.392h-153.356v-51.392h153.356z"></path></g></svg>`}
  />
);


const mockData: IOverdue[] = [
  { id: 1,  caseId: "C-2024-0001", name: "James Chen",    period: 36, installment: 15000, amount: 500000, overdueDay: 45,  overduePeriod: 2 },
  { id: 2,  caseId: "C-2024-0002", name: "Emily Wang",    period: 24, installment: 9500,  amount: 300000, overdueDay: 90,  overduePeriod: 3 },
  { id: 3,  caseId: "C-2024-0003", name: "Michael Lin",   period: 48, installment: 22000, amount: 800000, overdueDay: 15,  overduePeriod: 1 },
  { id: 4,  caseId: "C-2024-0004", name: "Sarah Liu",     period: 24, installment: 6800,  amount: 200000, overdueDay: 120, overduePeriod: 4 },
  { id: 5,  caseId: "C-2024-0005", name: "David Chang",   period: 60, installment: 28000, amount: 1000000,overdueDay: 30,  overduePeriod: 1 },
  { id: 6,  caseId: "C-2024-0006", name: "Amy Huang",     period: 36, installment: 13500, amount: 450000, overdueDay: 60,  overduePeriod: 2 },
  { id: 7,  caseId: "C-2024-0007", name: "Kevin Wu",      period: 48, installment: 17000, amount: 600000, overdueDay: 75,  overduePeriod: 3 },
  { id: 8,  caseId: "C-2024-0008", name: "Jessica Tsai",  period: 24, installment: 8200,  amount: 250000, overdueDay: 150, overduePeriod: 5 },
  { id: 9,  caseId: "C-2024-0009", name: "Brian Lee",     period: 36, installment: 21000, amount: 750000, overdueDay: 20,  overduePeriod: 1 },
  { id: 10, caseId: "C-2024-0010", name: "Nancy Ho",      period: 24, installment: 10200, amount: 320000, overdueDay: 90,  overduePeriod: 3 },
  { id: 11, caseId: "C-2024-0011", name: "Peter Cheng",   period: 48, installment: 15800, amount: 550000, overdueDay: 45,  overduePeriod: 2 },
  { id: 12, caseId: "C-2024-0012", name: "Linda Yang",    period: 24, installment: 6200,  amount: 180000, overdueDay: 180, overduePeriod: 6 },
  { id: 13, caseId: "C-2024-0013", name: "Tom Hsu",       period: 60, installment: 25000, amount: 900000, overdueDay: 35,  overduePeriod: 1 },
  { id: 14, caseId: "C-2024-0014", name: "Grace Liao",    period: 36, installment: 12500, amount: 400000, overdueDay: 60,  overduePeriod: 2 },
  { id: 15, caseId: "C-2024-0015", name: "Steven Kuo",    period: 48, installment: 18500, amount: 650000, overdueDay: 105, overduePeriod: 4 },
];

export const OverdueList = () => {
  const { tableProps, searchFormProps } = useTable<IOverdue>({
    resource: "posts", // Temporary API selection
    syncWithLocation: true,
    // Enable search functionality

    onSearch: (params: any): CrudFilters => {
      // Specify return type
      const { search } = params; // Search input field name="search"

      if (search) {
        return [
          {
            operator: "or", // Key: use OR logic
            value: [
              {
                field: "id", // Case No.
                operator: "contains",
                value: search,
              },
              {
                field: "name", // Name
                operator: "contains",
                value: search,
              },
              {
                field: "period", // Total Term
                operator: "contains",
                value: search,
              },
              {
                field: "installment", // Installment Amount
                operator: "contains",
                value: search,
              },
              {
                field: "amount", // Loan Amount
                operator: "contains",
                value: search,
              },
              {
                field: "overdueDay", // Overdue Days
                operator: "contains",
                value: search,
              },
              {
                field: "overduePeriod", // Overdue Terms
                operator: "contains",
                value: search,
              },
            ],
          },
        ];
      }

      return [];
    },
  });

  // Control modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Static data for modal display
  const staticData = {
    name: "Wang Xiaoming",
    identity: "A123456789",
    phone: "0912-345-678",
    address: "No. 1, Sec. 5, Zhongxiao E. Rd., Xinyi Dist., Taipei City",
    remarks: "Customer prefers to receive calls after 3 PM",
  };

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <List canCreate={false}>
        <div
          className="admin-section filter filter--overdue"
          style={{ marginBottom: "16px" }}
        >
          <Form {...searchFormProps}>
            <div className="row">
              <div className="col-md-3">
                <Space>
                  <span>Show count:</span>
                  <Select
                    defaultValue={10}
                    onChange={(value) => {
                      // Force update table pagination settings
                      tableProps.onChange?.(
                        {
                          ...tableProps.pagination,
                          current: 1,
                          pageSize: value,
                        },
                        {}, // filters
                        {}, // sorter
                        { action: "paginate", currentDataSource: [] },
                      );
                    }}
                    options={[
                      { value: 10, label: "Top 10" },
                      { value: 50, label: "Top 50" },
                      { value: 100, label: "Top 100" },
                      { value: 9999, label: "Show All" },
                    ]}
                  />
                </Space>
              </div>
              <div className="col-md-3">
                <Form.Item name="state">
                  <Select
                    placeholder="Case Status"
                    options={[
                      { value: "state-1", label: "Draft" },
                      { value: "state-2", label: "Under Review" },
                      { value: "state-3", label: "Pending Supplement" },
                      { value: "state-4", label: "Supplemental Guarantee" },
                    ]}
                  />
                </Form.Item>
              </div>
              <div className="col-md-3">
                <Form.Item name="overdue-day">
                  <Select
                    placeholder="Overdue Days"
                    options={[
                      { value: "overdue-day-1", label: "Within 7 days" },
                      { value: "overdue-day-2", label: "8-15 days" },
                      { value: "overdue-day-3", label: "16-30 days" },
                      { value: "overdue-day-4", label: "31-60 days" },
                      { value: "overdue-day-5", label: "61-90 days" },
                      { value: "overdue-day-6", label: "90-180 days" },
                      { value: "overdue-day-7", label: "Over 180 days" },
                    ]}
                  />
                </Form.Item>
              </div>
              <div className="col-md-3">
                <Form.Item name="search">
                  <Input
                    placeholder="Enter keyword"
                    onChange={() => {
                      searchFormProps.form?.submit();
                    }}
                  />
                </Form.Item>
              </div>
              <div className="col-12 p-0">
                <div className="d-flex flex-wrap align-items-center gap-3 pt-3 pb-4">
                  <Checkbox>Product Loan</Checkbox>
                  <Checkbox>Personal Microloan</Checkbox>
                  <Checkbox>Loan Amount</Checkbox>
                  <Checkbox>Motorcycle Loan</Checkbox>
                  <Checkbox>Second Mortgage</Checkbox>
                </div>
              </div>
              <div className="col-12">
                <div className="d-flex align-items-center justify-content-between">
                  <Form.Item>
                    <Button className="btn-clear">Clear</Button>
                  </Form.Item>
                  <Form.Item>
                    <Button
                      type="primary"
                      htmlType="submit"
                      className="btn-submit"
                    >
                      Search
                    </Button>
                  </Form.Item>
                </div>
              </div>
            </div>
          </Form>
        </div>
        <div className="admin-section">
          <div className="d-flex align-items-center justify-content-end mb-4">
            <Button>Export Excel</Button>
          </div>
          <Table dataSource={mockData} rowKey="id" scroll={{ x: "max-content" }}>
            <Table.Column title="Select" render={() => <Checkbox />} />
            <Table.Column dataIndex="id" title="No." />
            <Table.Column dataIndex="caseId" title="Case No." />
            <Table.Column dataIndex="name" title="Name" />
            <Table.Column dataIndex="period" title="Total Term" />
            <Table.Column dataIndex="installment" title="Installment Amount" />
            <Table.Column dataIndex="amount" title="Loan Amount" />
            <Table.Column dataIndex="overdueDay" title="Overdue Days" />
            <Table.Column dataIndex="overduePeriod" title="Overdue Terms" />
            {/* NPL ratio only shown for Second Mortgage; others show "-" */}
            <Table.Column
              title={"Collection Status"}
              render={() => (
                <Space>
                  <Form.Item name={"collection"}>
                    <Select
                      placeholder="Please select"
                      options={[
                        { value: "phone-collect", label: "Phone Collection" },
                        { value: "empty", label: "Invalid Number" },
                      ]}
                    />
                  </Form.Item>
                </Space>
              )}
            />
            <Table.Column
              title={"Legal Progress"}
              render={() => (
                <Space>
                  <Form.Item name={"law"}>
                    <Select
                      placeholder="Please select"
                      options={[
                        { value: "law-1", label: "Certified Mail" },
                        { value: "law-2", label: "Court Ruling" },
                        { value: "law-3", label: "Court Hearing" },
                        { value: "law-4", label: "Enforcement" },
                        { value: "law-5", label: "Foreclosure" },
                      ]}
                    />
                  </Form.Item>
                </Space>
              )}
            />
            <Table.Column
              title={"View Contact Info"}
              render={() => (
                <Space>
                  <Button
                    size="small"
                    icon={<CustomIcon />}
                    onClick={showModal} // Trigger modal and pass ID
                  />
                </Space>
              )}
            />
          </Table>
        </div>
      </List>
      <Modal
        title="Contact Details"
        open={isModalOpen}
        onCancel={handleCancel}
        footer={[
          <Button key="close" type="primary" onClick={handleCancel}>
            Save
          </Button>,
        ]}
      >
        <Descriptions bordered column={1}>
          <Descriptions.Item label="Contact Name">
            {staticData.name}
          </Descriptions.Item>
          <Descriptions.Item label="ID Number">
            {staticData.identity}
          </Descriptions.Item>
          <Descriptions.Item label="Phone">
            {staticData.phone}
          </Descriptions.Item>
          <Descriptions.Item label="Address">
            {staticData.address}
          </Descriptions.Item>
          <Descriptions.Item label="Remarks">
            <TextArea
              placeholder="Enter remarks"
              defaultValue={staticData.remarks}
              onChange={(e) => console.log(e.target.value)}
              autoSize={{ minRows: 3, maxRows: 6 }}
            />
          </Descriptions.Item>
        </Descriptions>
      </Modal>
    </>
  );
};
