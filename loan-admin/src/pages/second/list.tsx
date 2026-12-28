import {
  DateField,
  List,
  ShowButton,
  useTable,
} from "@refinedev/antd";
import { type BaseRecord, useMany } from "@refinedev/core";
import { Space, Form, Button, Input, Table, DatePicker, Select } from "antd";
import React, { useState } from "react";

// Define data types
interface ISecond {
  id: number;
  caseId: string; // Case No.
  applicant: string; // Applicant
  applicantId: string; // Applicant ID
  price: number; // Loan Amount
  installment: number; // Installment Amount
  period: number; // Term (months)
  disbursementDate: string; // Disbursement Date
  overdue: string; // Overdue
  state: string; // Case Status
}


const mockData: ISecond[] = [
  { id: 1,  caseId: "S-2024-0001", applicant: "James Chen",    applicantId: "A123456789", price: 2000000,  installment: 12000, period: 240, disbursementDate: "05/01/2024", overdue: "No",  state: "Approved" },
  { id: 2,  caseId: "S-2024-0002", applicant: "Emily Wang",    applicantId: "B234567890", price: 1500000,  installment: 9500,  period: 180, disbursementDate: "08/01/2024", overdue: "No",  state: "Under Review" },
  { id: 3,  caseId: "S-2024-0003", applicant: "Michael Lin",   applicantId: "C345678901", price: 3000000,  installment: 18000, period: 240, disbursementDate: "10/01/2024", overdue: "Yes", state: "Approved" },
  { id: 4,  caseId: "S-2024-0004", applicant: "Sarah Liu",     applicantId: "D456789012", price: 1200000,  installment: 7800,  period: 180, disbursementDate: "12/01/2024", overdue: "No",  state: "Approved" },
  { id: 5,  caseId: "S-2024-0005", applicant: "David Chang",   applicantId: "E567890123", price: 5000000,  installment: 30000, period: 240, disbursementDate: "15/01/2024", overdue: "No",  state: "Under Review" },
  { id: 6,  caseId: "S-2024-0006", applicant: "Amy Huang",     applicantId: "F678901234", price: 2500000,  installment: 15000, period: 240, disbursementDate: "18/01/2024", overdue: "Yes", state: "Approved" },
  { id: 7,  caseId: "S-2024-0007", applicant: "Kevin Wu",      applicantId: "G789012345", price: 1800000,  installment: 11000, period: 180, disbursementDate: "20/01/2024", overdue: "No",  state: "Rejected" },
  { id: 8,  caseId: "S-2024-0008", applicant: "Jessica Tsai",  applicantId: "H890123456", price: 900000,   installment: 6000,  period: 180, disbursementDate: "22/01/2024", overdue: "No",  state: "Approved" },
  { id: 9,  caseId: "S-2024-0009", applicant: "Brian Lee",     applicantId: "I901234567", price: 4000000,  installment: 24000, period: 240, disbursementDate: "25/01/2024", overdue: "Yes", state: "Approved" },
  { id: 10, caseId: "S-2024-0010", applicant: "Nancy Ho",      applicantId: "J012345678", price: 1600000,  installment: 10000, period: 180, disbursementDate: "28/01/2024", overdue: "No",  state: "Under Review" },
  { id: 11, caseId: "S-2024-0011", applicant: "Peter Cheng",   applicantId: "K123456780", price: 2200000,  installment: 13500, period: 240, disbursementDate: "01/02/2024", overdue: "No",  state: "Approved" },
  { id: 12, caseId: "S-2024-0012", applicant: "Linda Yang",    applicantId: "L234567891", price: 800000,   installment: 5500,  period: 180, disbursementDate: "03/02/2024", overdue: "Yes", state: "Rejected" },
  { id: 13, caseId: "S-2024-0013", applicant: "Tom Hsu",       applicantId: "M345678902", price: 3500000,  installment: 21000, period: 240, disbursementDate: "05/02/2024", overdue: "No",  state: "Approved" },
  { id: 14, caseId: "S-2024-0014", applicant: "Grace Liao",    applicantId: "N456789013", price: 1300000,  installment: 8500,  period: 180, disbursementDate: "08/02/2024", overdue: "No",  state: "Under Review" },
  { id: 15, caseId: "S-2024-0015", applicant: "Steven Kuo",    applicantId: "O567890124", price: 2800000,  installment: 17000, period: 240, disbursementDate: "10/02/2024", overdue: "Yes", state: "Approved" },
];

export const SecondList = () => {
    const { tableProps, searchFormProps } = useTable<ISecond>({
      resource: "posts",
      syncWithLocation: true,
    });
      const [collapsed, setCollapsed] = useState(true);

  return (
    <List
      canCreate={true}
      createButtonProps={{
        children: "Add",
      }}
    >
      <div className="admin-section overview">
        <div className="d-flex flex-sm-row flex-column align-items-sm-center align-items-start justify-content-between">
          <label>Overview</label>
          <Form.Item name={"state"}>
            <Select
              placeholder="Please select"
              options={[
                { value: "filter-1", label: "Personal Loan" },
                { value: "filter-2", label: "Car Loan" },
                { value: "filter-3", label: "Mortgage" },
                { value: "filter-4", label: "Product Loan" },
                { value: "filter-5", label: "Pawn Shop" },
              ]}
            />
          </Form.Item>
        </div>
        <div className="row mt-2">
          <div className="col-lg-2 col-sm-4 col-6">
            <div className="overview-item">
              <p>100K</p>
              <span>Loan Amount</span>
            </div>
          </div>
          <div className="col-lg-2 col-sm-4 col-6">
            <div className="overview-item">
              <p>100K</p>
              <span>Uncollected Principal</span>
            </div>
          </div>
          <div className="col-lg-2 col-sm-4 col-6">
            <div className="overview-item">
              <p>100K</p>
              <span>Uncollected Interest</span>
            </div>
          </div>
          <div className="col-lg-2 col-sm-4 col-6">
            <div className="overview-item">
              <p className="color-blue">100K</p>
              <span>Collected Principal</span>
            </div>
          </div>
          <div className="col-lg-2 col-sm-4 col-6">
            <div className="overview-item">
              <p className="color-blue">100K</p>
              <span>Collected Interest</span>
            </div>
          </div>
          <div className="col-lg-2 col-sm-4 col-6">
            <div className="overview-item">
              <p className="color-primary">100K</p>
              <span>NPL Ratio</span>
            </div>
          </div>
        </div>
      </div>
      <Form
        {...searchFormProps}
        layout="inline"
        className="admin-section filter mb-3"
      >
        <div className="filter-head">
          <label>Search</label>
          <Button
            className="btn-collaspe"
            type="text"
            onClick={() => setCollapsed((prev) => !prev)}
            icon={
              <span
                style={{
                  display: "inline-block",
                  transform: collapsed ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "0.2s",
                }}
              >
                <svg
                  id="fi_3838683"
                  clip-rule="evenodd"
                  fill-rule="evenodd"
                  height="512"
                  stroke-linejoin="round"
                  stroke-miterlimit="2"
                  viewBox="0 0 24 24"
                  width="512"
                >
                  <path
                    id="path2"
                    d="m12 9.414-6.293 6.293c-.39.39-1.024.39-1.414 0s-.39-1.024 0-1.414l7-7c.39-.391 1.024-.391 1.414 0l7 7c.39.39.39 1.024 0 1.414s-1.024.39-1.414 0z"
                  ></path>
                </svg>
              </span>
            }
          />
        </div>
        <div
          className="filter-content"
          style={{
            maxHeight: collapsed ? 0 : 500,
            overflow: "hidden",
            transition: "all 0.3s ease",
          }}
        >
          <div className="row">
            <div className="col-md-7">
              <div className="row">
                <div className="col-md-6">
                  <Form.Item name="caseStart" className="filter-input">
                    <DatePicker placeholder="DD/MM/YYYY" />
                  </Form.Item>
                </div>
                <div className="col-md-6">
                  <Form.Item name="caseEnd" className="filter-input">
                    <DatePicker placeholder="DD/MM/YYYY" />
                  </Form.Item>
                </div>
              </div>
            </div>
            <div className="col-md-5">
              <Form.Item name="caseId" className="filter-input">
                <Input placeholder="Case No." />
              </Form.Item>
            </div>
            <div className="col-md-6 ps-0">
              <div className="row">
                <div className="col-6">
                  <Form.Item
                    name="applicantId"
                    className="filter-input pe-md-0 pe-2"
                  >
                    <Input placeholder="Applicant ID" />
                  </Form.Item>
                </div>
                <div className="col-6">
                  <Form.Item
                    name="applicant"
                    className="filter-input ps-md-0 ps-2"
                  >
                    <Input placeholder="Applicant Name" />
                  </Form.Item>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="row">
                <div className="col-6">
                  <Form.Item
                    name="guarantorId"
                    className="filter-input pe-md-0 pe-2"
                  >
                    <Input placeholder="Guarantor ID" />
                  </Form.Item>
                </div>
                <div className="col-6">
                  <Form.Item
                    name="guarantor"
                    className="filter-input ps-md-0 ps-2"
                  >
                    <Input placeholder="Guarantor Name" />
                  </Form.Item>
                </div>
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
        </div>
      </Form>
      <Table dataSource={mockData} rowKey="id" scroll={{ x: "max-content" }} className="admin-section">
        <Table.Column dataIndex="id" title="No." />
        <Table.Column dataIndex="caseId" title="Case No." />
        <Table.Column dataIndex="applicant" title="Applicant" />
        <Table.Column dataIndex="applicantId" title="Applicant ID" />
        <Table.Column dataIndex="price" title="Loan Amount" />
        <Table.Column dataIndex="installment" title="Installment Amount" />
        <Table.Column dataIndex="period" title="Term (months)" />
        <Table.Column dataIndex="disbursementDate" title="Disbursement Date" />
        <Table.Column dataIndex="overdue" title="Overdue" />
        <Table.Column
          dataIndex="disbursementDate"
          title="Disbursement Date"
          render={(value) => <DateField value={value} format="DD/MM/YYYY" />}
        />
        <Table.Column dataIndex="state" title="Case Status" />
        <Table.Column
          title={"View"}
          dataIndex="actions"
          render={(_, record: BaseRecord) => (
            <Space>
              <ShowButton hideText size="small" recordItemId={record.id} />
            </Space>
          )}
        />
      </Table>
    </List>
  );
};
