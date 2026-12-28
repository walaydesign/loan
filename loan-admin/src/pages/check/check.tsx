import { Edit, useForm } from "@refinedev/antd";
import React, { useState } from "react";
import { useBack } from "@refinedev/core";
import { Typography } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
const { Title, Text } = Typography;
import {
  Form,
  Button,
  Input,
  Space,
  Table,
  Select,
  Modal,
  Radio,
  Descriptions,
  Image as AntdImage,
  Checkbox,
  DatePicker,
} from "antd";

const { TextArea } = Input;

export const Check = () => {
    const { form, formProps } = useForm();
    const goBack = useBack();

  // Approval confirmation data
  const approval = [
    {
      label: "Customer No.",
      description: "12345",
    },
    {
      label: "Customer Name",
      description: "Wang Xiaohua",
    },
    {
      label: "Approval Score",
      description: "10",
    },
    {
      label: "Loanable Amount / Term",
      description: "1,000,000 / 12 months",
    },
    {
      label: "Customer Salary",
      description: "High", // Options: High, Medium, Low
    },
    {
      label: "Customer Work Experience",
      description: "Long", // Options: Long, Moderate, Short
    },
    {
      label: "Customer Occupation",
      description: "Excellent", // Options: Excellent, Average, Poor
    },
    {
      label: "Overall Rating",
      description: "Excellent", // Options: Excellent, Average, Poor
    },
    {
      label: "Motorcycle Condition",
      description: "3-year vehicle",
    },
    {
      label: "Gender",
      description: "Female",
    },
    {
      label: "Age",
      description: "20",
    },
    {
      label: "Work Experience",
      description: "Under 1 year",
    },
    {
      label: "Salary",
      description: "3k",
    },
    {
      label: "Debt",
      description: "1,000,000",
    },
    {
      label: "Credit Status",
      description: "blablabla",
    },
    {
      label: "Customer Repayment Ability",
      description: "12345",
    },
  ];

  return (
    <div className="has-no-back">
      <Edit
        title="Approval Confirmation"
        breadcrumb={false}
        headerButtons={() => (
          <Button className="btn-back" icon={<ArrowLeftOutlined />} onClick={() => goBack()}></Button>
        )}
        footerButtons={() => (
          <Space>
            <Button type="primary">Submit</Button>
          </Space>
        )}
      >
        <Button className="approval-export">Export PDF</Button>
        <Descriptions bordered column={2}>
          {approval.map((item, index) => (
            <Descriptions.Item label={item.label} key={index}>
              {item.description}
            </Descriptions.Item>
          ))}
        </Descriptions>

        <Form className="approval-form">
          <Form.Item label="Overall Assessment" name="auditRemark">
            <TextArea rows={4} placeholder="Please enter..." showCount />
          </Form.Item>
          <Form.Item label="Rejection Reasons (multiple select)" name="reason">
            <Checkbox.Group>
              <Space direction="vertical">
                <Checkbox value="reason-1">Excessive debt</Checkbox>
                <Checkbox value="reason-2">Abnormal credit data</Checkbox>
                <Checkbox value="reason-3">Refinancing period too short</Checkbox>
                <Checkbox value="reason-4">Requested amount too high</Checkbox>
                <Checkbox value="reason-5" className="checkbox-other">
                  Other
                  <Form.Item name="other">
                    <Input placeholder="Please enter" />
                  </Form.Item>
                </Checkbox>
              </Space>
            </Checkbox.Group>
          </Form.Item>
          <h3>Approved Loan Conditions</h3>
          <Form.Item label="Additional Conditions (multiple select)" name="condition">
            <Checkbox.Group>
              <Space direction="vertical">
                <Checkbox value="conditoin-1">Provide labor insurance change list</Checkbox>
                <Checkbox value="conditoin-2">Provide joint credit check data</Checkbox>
                <Checkbox value="conditoin-3">Provide first 3 car loan payment receipts</Checkbox>
                <Checkbox value="conditoin-4">Add guarantor (employment/financial)</Checkbox>
                <Checkbox value="conditoin-5">Reduce approved amount</Checkbox>
                <Checkbox value="conditoin-5" className="checkbox-other">
                  Other
                  <Form.Item name="other">
                    <Input placeholder="Please enter" />
                  </Form.Item>
                </Checkbox>
              </Space>
            </Checkbox.Group>
          </Form.Item>
          <div className="row">
            <div className="col-md-6">
              <Form.Item label={"Condition Completion Date"} name={"finishDate"}>
                <DatePicker placeholder="Please select" />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Approval Date"} name={"approvalDate"}>
                <DatePicker placeholder="Please select" />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Account Management Fee"} name={"maintence"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Approved Amount"} name={"amount"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Handling Fee"} name={"fee"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Loan Term"} name={"peroid"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Security Registration Fee"} name={"settingfee"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Approved Interest Rate"} name={"rate"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Tax/Fine Notice"} name={"fine"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Disbursement Date"} name={"disburseDate"}>
                <DatePicker placeholder="Please select" />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"1st Disbursement"} name={"first"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Start Disbursement Date"} name={"startDisburseDate"}>
                <DatePicker placeholder="Please select" />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Debt Repayment Amount"} name={"compensation"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Advance Payment + Internal Fees (Mgmt+Service)"} name={"advance"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"2nd Disbursement"} name={"second"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Customer Account Amount"} name={"accountAmount"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Disbursement Date"} name={"disburseDate"}>
                <DatePicker placeholder="Please select" />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Customer Disbursement Date"} name={"clientDisburseDate"}>
                <DatePicker placeholder="Please select" />
              </Form.Item>
            </div>
            <div className="col-12">
              <h4>Disbursement Accounts</h4>
              <h5>1st Designated</h5>
              <div className="row">
                <div className="col-md-3">
                  <Form.Item label={"Bank"} name={"bank-1"}>
                    <Input />
                  </Form.Item>
                </div>
                <div className="col-md-3">
                  <Form.Item label={"Account Name"} name={"accountName-1"}>
                    <Input />
                  </Form.Item>
                </div>
                <div className="col-md-3">
                  <Form.Item label={"Account No."} name={"account-1"}>
                    <Input />
                  </Form.Item>
                </div>
                <div className="col-md-3">
                  <Form.Item label={"Amount"} name={"amount-1"}>
                    <Input />
                  </Form.Item>
                </div>
              </div>
              <h5>2nd Designated</h5>
              <div className="row">
                <div className="col-md-3">
                  <Form.Item label={"Bank"} name={"bank-2"}>
                    <Input />
                  </Form.Item>
                </div>
                <div className="col-md-3">
                  <Form.Item label={"Account Name"} name={"accountName-2"}>
                    <Input />
                  </Form.Item>
                </div>
                <div className="col-md-3">
                  <Form.Item label={"Account No."} name={"account-2"}>
                    <Input />
                  </Form.Item>
                </div>
                <div className="col-md-3">
                  <Form.Item label={"Amount"} name={"amount-2"}>
                    <Input />
                  </Form.Item>
                </div>
              </div>
              <h5>3rd Designated</h5>
              <div className="row">
                <div className="col-md-3">
                  <Form.Item label={"Bank"} name={"bank-3"}>
                    <Input />
                  </Form.Item>
                </div>
                <div className="col-md-3">
                  <Form.Item label={"Account Name"} name={"accountName-3"}>
                    <Input />
                  </Form.Item>
                </div>
                <div className="col-md-3">
                  <Form.Item label={"Account No."} name={"account-3"}>
                    <Input />
                  </Form.Item>
                </div>
                <div className="col-md-3">
                  <Form.Item label={"Amount"} name={"amount-3"}>
                    <Input />
                  </Form.Item>
                </div>
              </div>
            </div>
            <div className="col-12">
              <Form.Item label={"Customer Payment Method"} name={"payWay"}>
                <Input />
              </Form.Item>
            </div>
          </div>
        </Form>
      </Edit>
    </div>
  );
};
