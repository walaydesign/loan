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
interface ISearch {
  id: number;
  caseId: string; // Case No.
  product: string; // Product
  applicant: string; // Applicant
  applicantId: string; // Applicant ID
  merchant: string; // Merchant
  price: number; //Loan Amount
  installment: number; // Installment
  period: number; // Term
  licensePlate: string; // License Plate
  disbursementDate: string; // Disbursement Date
  state: string; // Case Status
}


const mockData: ISearch[] = [
  { id: 1,  caseId: "C-2024-0001", product: "Personal Loan", applicant: "James Chen",    applicantId: "A123456789", merchant: "Taipei Branch",    price: 500000,  installment: 15000, period: 36, licensePlate: "ABC-1234", disbursementDate: "05/01/2024", state: "Approved" },
  { id: 2,  caseId: "C-2024-0002", product: "Auto Loan",     applicant: "Emily Wang",    applicantId: "B234567890", merchant: "Xinyi Branch",     price: 800000,  installment: 18000, period: 60, licensePlate: "XYZ-5678", disbursementDate: "08/01/2024", state: "Approved" },
  { id: 3,  caseId: "C-2024-0003", product: "Mortgage",      applicant: "Michael Lin",   applicantId: "C345678901", merchant: "Zhonghe Branch",   price: 5000000, installment: 28000, period: 240,licensePlate: "",          disbursementDate: "10/01/2024", state: "Under Review" },
  { id: 4,  caseId: "C-2024-0004", product: "Personal Loan", applicant: "Sarah Liu",     applicantId: "D456789012", merchant: "Banqiao Branch",   price: 300000,  installment: 9500,  period: 36, licensePlate: "",          disbursementDate: "12/01/2024", state: "Approved" },
  { id: 5,  caseId: "C-2024-0005", product: "Product Loan",  applicant: "David Chang",   applicantId: "E567890123", merchant: "Taoyuan Branch",   price: 150000,  installment: 5000,  period: 24, licensePlate: "",          disbursementDate: "15/01/2024", state: "Approved" },
  { id: 6,  caseId: "C-2024-0006", product: "Auto Loan",     applicant: "Amy Huang",     applicantId: "F678901234", merchant: "Zhubei Branch",    price: 700000,  installment: 16000, period: 48, licensePlate: "DEF-2345", disbursementDate: "18/01/2024", state: "Rejected" },
  { id: 7,  caseId: "C-2024-0007", product: "Personal Loan", applicant: "Kevin Wu",      applicantId: "G789012345", merchant: "Tainan Branch",    price: 450000,  installment: 13500, period: 36, licensePlate: "",          disbursementDate: "20/01/2024", state: "Approved" },
  { id: 8,  caseId: "C-2024-0008", product: "Pawnshop",      applicant: "Jessica Tsai",  applicantId: "H890123456", merchant: "Kaohsiung Branch", price: 100000,  installment: 4000,  period: 12, licensePlate: "",          disbursementDate: "22/01/2024", state: "Approved" },
  { id: 9,  caseId: "C-2024-0009", product: "Mortgage",      applicant: "Brian Lee",     applicantId: "I901234567", merchant: "Taichung Branch",  price: 4000000, installment: 23000, period: 240,licensePlate: "",          disbursementDate: "25/01/2024", state: "Under Review" },
  { id: 10, caseId: "C-2024-0010", product: "Auto Loan",     applicant: "Nancy Ho",      applicantId: "J012345678", merchant: "Taipei Branch",    price: 600000,  installment: 14000, period: 60, licensePlate: "GHI-3456", disbursementDate: "28/01/2024", state: "Approved" },
  { id: 11, caseId: "C-2024-0011", product: "Personal Loan", applicant: "Peter Cheng",   applicantId: "K123456780", merchant: "Xinyi Branch",     price: 550000,  installment: 15800, period: 36, licensePlate: "",          disbursementDate: "01/02/2024", state: "Approved" },
  { id: 12, caseId: "C-2024-0012", product: "Product Loan",  applicant: "Linda Yang",    applicantId: "L234567891", merchant: "Banqiao Branch",   price: 80000,   installment: 3200,  period: 24, licensePlate: "",          disbursementDate: "03/02/2024", state: "Rejected" },
  { id: 13, caseId: "C-2024-0013", product: "Mortgage",      applicant: "Tom Hsu",       applicantId: "M345678902", merchant: "Zhonghe Branch",   price: 6000000, installment: 35000, period: 240,licensePlate: "",          disbursementDate: "05/02/2024", state: "Approved" },
  { id: 14, caseId: "C-2024-0014", product: "Personal Loan", applicant: "Grace Liao",    applicantId: "N456789013", merchant: "Taoyuan Branch",   price: 400000,  installment: 12500, period: 36, licensePlate: "",          disbursementDate: "08/02/2024", state: "Under Review" },
  { id: 15, caseId: "C-2024-0015", product: "Auto Loan",     applicant: "Steven Kuo",    applicantId: "O567890124", merchant: "Tainan Branch",    price: 650000,  installment: 15000, period: 60, licensePlate: "JKL-4567", disbursementDate: "10/02/2024", state: "Approved" },
];

export const SearchList = () => {
  const { tableProps, searchFormProps } = useTable<ISearch>({
    syncWithLocation: true,
  });
  const [collapsed, setCollapsed] = useState(true);

  return (
    <List canCreate={false}>
      <div className="admin-section overview">
        <div className="d-flex flex-sm-row flex-column align-items-sm-center align-items-start justify-content-between">
          <label>Overview</label>
          <Form.Item name={"state"}>
            <Select
              placeholder="Please select"
              options={[
                { value: "filter-1", label: "Personal Loan" },
                { value: "filter-2", label: "Auto Loan" },
                { value: "filter-3", label: "Mortgage" },
                { value: "filter-4", label: "Product Loan" },
                { value: "filter-5", label: "Pawnshop" },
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
              <span>Outstanding Principal</span>
            </div>
          </div>
          <div className="col-lg-2 col-sm-4 col-6">
            <div className="overview-item">
              <p>100K</p>
              <span>Outstanding Interest</span>
            </div>
          </div>
          <div className="col-lg-2 col-sm-4 col-6">
            <div className="overview-item">
              <p className="color-blue">100K</p>
              <span>Recovered Principal</span>
            </div>
          </div>
          <div className="col-lg-2 col-sm-4 col-6">
            <div className="overview-item">
              <p className="color-blue">100K</p>
              <span>Recovered Interest</span>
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
        className="admin-section filter"
        style={{ marginBottom: "16px" }}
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
            <div className="col-md-6">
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
            <div className="col-md-6">
              <Form.Item name="caseId" className="filter-input">
                <Input placeholder="Case No." />
              </Form.Item>
            </div>
            <div className="col-md-6 ps-0">
              <div className="row">
                <div className="col-md-4 col-5 pe-2">
                  <Form.Item name="applicantId" className="filter-input">
                    <Input placeholder="Applicant ID" />
                  </Form.Item>
                </div>
                <div className="col-md-8 col-7 ps-2">
                  <Form.Item name="applicant" className="filter-input">
                    <Input placeholder="Applicant Name" />
                  </Form.Item>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="row">
                <div className="col-md-4 col-5 pe-2">
                  <Form.Item name="guarantorId" className="filter-input">
                    <Input placeholder="Guarantor ID" />
                  </Form.Item>
                </div>
                <div className="col-md-8 col-7 ps-2">
                  <Form.Item name="guarantor" className="filter-input">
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
        <Table.Column dataIndex="product" title="Product" />
        <Table.Column dataIndex="applicant" title="Applicant" />
        <Table.Column dataIndex="applicantId" title="Applicant ID" />
        <Table.Column dataIndex="merchant" title="Merchant" />
        <Table.Column dataIndex="price" title="Loan Amount" />
        <Table.Column dataIndex="installment" title="Installment" />
        <Table.Column dataIndex="period" title="Term" />
        <Table.Column dataIndex="licensePlate" title="License Plate" />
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
