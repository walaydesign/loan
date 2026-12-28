import { Show, useForm, useTable, TextField } from "@refinedev/antd";
import React, { useState } from "react";
import { useShow } from "@refinedev/core";
import { Typography } from "antd";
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

const { Title } = Typography;

// Member data
const memberData = {
  basic: {
    title: "Applicant Basic Information",
    content: [
      {
        label: "Case No.",
        description: "123456",
      },
      {
        label: "ID Number",
        description: "Q123456789",
      },
      {
        label: "Applicant Name",
        description: "Wang Xiaoming",
      },
      {
        label: "Mobile Phone",
        description: "0987654321",
      },
      {
        label: "ID Issue Date",
        description: "110/01/01",
      },
      {
        label: "ID Issue Location",
        description: "Southern City",
      },
      {
        label: "ID Reissue Type",
        description: "Renewal",
      },
      {
        label: "Date of Birth",
        description: "101/01/01",
      },
      {
        label: "Contact Address",
        description: "No. 1, Sec. 5, Zhongxiao E. Rd., Xinyi Dist., Taipei City",
      },
      {
        label: "Household Phone",
        description: "061234567",
      },
      {
        label: "Company Name",
        description: "Xyloc Co., Ltd.",
      },
      {
        label: "Monthly Salary",
        description: "3~4k",
      },
      {
        label: "Company Phone",
        description: "061234567",
      },
      {
        label: "Work Experience",
        description: "1-3 years",
      },
      {
        label: "Loan Amount",
        description: "3,000,000",
      },
      {
        label: "Installment Plan",
        description: "Plan Name",
      },
      {
        label: "Installment Term",
        description: "12 months",
      },
      {
        label: "Monthly Payment",
        description: "3000",
      },
    ],
  },
  house: {
    title: "Property Information",
    content: [
      {
        label: "Property Address",
        description: "No. 1, Sec. 5, Zhongxiao E. Rd., Xinyi Dist., Taipei City",
      },
      {
        label: "Property Type",
        description: "High-rise Building",
      },
      {
        label: "Property Valuation",
        description: "$10,000,000",
      },
    ],
  },
  loan: {
    title: "Loan Structure",
    content: [
      {
        label: "1st Mortgage Bank",
        description: "CTBC Bank",
      },
      {
        label: "1st Mortgage Remaining Principal",
        description: "1,000,000",
      },
      {
        label: "2nd Mortgage Application Amount",
        description: "$10,000,000",
      },
      {
        label: "NPL Ratio",
        description: "5%",
      },
    ],
  },
  disburseAccount: {
    title: "Disbursement Account Information",
    content: [
      {
        label: "Account Holder Name",
        description: "Wang Daming",
      },
      {
        label: "Account Holder ID Number",
        description: "W123456789",
      },
      {
        label: "Bank Code",
        description: "822",
      },
      {
        label: "Bank Name",
        description: "CTBC Bank",
      },
      {
        label: "Branch Code",
        description: "123",
      },
      {
        label: "Branch Name",
        description: "Butterfly Branch",
      },
      {
        label: "Account Number",
        description: "123456",
      },
    ],
  },
  document: {
    title: "Uploaded Files",
    content: [
      {
        identityType: "Applicant",
        documentType: "ID Card (Front)",
        url: "https://images.unsplash.com/photo-1774084930657-0492ced3ee10?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      {
        identityType: "Guarantor",
        documentType: "Student ID (Back)",
        url: "https://images.unsplash.com/photo-1774084930657-0492ced3ee10?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
    ],
  },
  garantor: {
    title: "Guarantor Information",
    content: [
      [
        {
          label: "Guarantor Name",
          description: "Wang Aming",
        },
        {
          label: "Relationship",
          description: "Mother-Daughter",
        },
        {
          label: "ID Number",
          description: "E123456789",
        },
        {
          label: "ID Issue Date",
          description: "111/01/11",
        },
        {
          label: "ID Issue Location",
          description: "Taipei City",
        },
        {
          label: "ID Reissue Type",
          description: "Reissue",
        },
        {
          label: "Date of Birth",
          description: "100/10/10",
        },
        {
          label: "Mobile Phone",
          description: "0987654321",
        },
        {
          label: "Contact Address",
          description: "No. 1, Sec. 5, Zhongxiao E. Rd., Xinyi Dist., Taipei City",
        },
        {
          label: "Household Phone",
          description: "0212345678",
        },
        {
          label: "Current Residence Address",
          description: "No. 1, Sec. 5, Zhongxiao E. Rd., Xinyi Dist., Taipei City",
        },
        {
          label: "Current Residence Phone",
          description: "0212345678",
        },
        {
          label: "Company Name",
          description: "TSMC",
        },
        {
          label: "Company Phone",
          description: "0312345678-123",
        },
      ],
      [
        {
          label: "Guarantor Name",
          description: "Wang Xiaomei",
        },
        {
          label: "Relationship",
          description: "Mother-Daughter",
        },
        {
          label: "ID Number",
          description: "E123456789",
        },
        {
          label: "ID Issue Date",
          description: "111/01/11",
        },
        {
          label: "ID Issue Location",
          description: "Taipei City",
        },
        {
          label: "ID Reissue Type",
          description: "Reissue",
        },
        {
          label: "Date of Birth",
          description: "100/10/10",
        },
        {
          label: "Mobile Phone",
          description: "0987654321",
        },
        {
          label: "Contact Address",
          description: "No. 1, Sec. 5, Zhongxiao E. Rd., Xinyi Dist., Taipei City",
        },
        {
          label: "Household Phone",
          description: "0212345678",
        },
        {
          label: "Current Residence Address",
          description: "No. 1, Sec. 5, Zhongxiao E. Rd., Xinyi Dist., Taipei City",
        },
        {
          label: "Current Residence Phone",
          description: "0212345678",
        },
        {
          label: "Company Name",
          description: "TSMC",
        },
        {
          label: "Company Phone",
          description: "0312345678-123",
        },
      ],
    ],
  },
  contact: {
    title: "Contact Information",
    content: [
      [
        {
          label: "Contact Name",
          description: "Wang Mingming",
        },
        {
          label: "Relationship",
          description: "Father-Son",
        },
        {
          label: "Landline Phone",
          description: "061234567",
        },
        {
          label: "Mobile Phone",
          description: "0987654321",
        },
      ],
      [
        {
          label: "Contact Name",
          description: "Wang Xiaohua",
        },
        {
          label: "Relationship",
          description: "Husband-Wife",
        },
        {
          label: "Landline Phone",
          description: "061234567",
        },
        {
          label: "Mobile Phone",
          description: "0987654321",
        },
      ],
    ],
  },
};

export const SecondShow = () => {
  const [selectedData, setSelectedData] = useState<any>(null);
  const { form, formProps } = useForm();

  const [activeModal, setActiveModal] = useState<string | null>(null);
  const closeModal = () => setActiveModal(null);

  return (
    <>
      <Show title="Case #12345 Details" headerButtons={() => null} breadcrumb={false}>
        <div className="application-content">
          <h3>{memberData.basic.title}</h3>
          <Descriptions bordered column={2}>
            {memberData.basic.content.map((item, index) => (
              <Descriptions.Item label={item.label} key={index}>
                {item.description}
              </Descriptions.Item>
            ))}
          </Descriptions>
        </div>
        <div className="application-content">
          <h3>{memberData.house.title}</h3>
          <Descriptions bordered column={2}>
            {memberData.house.content.map((item, index) => (
              <Descriptions.Item label={item.label} key={index}>
                {item.description}
              </Descriptions.Item>
            ))}
          </Descriptions>
        </div>
        <div className="application-content">
          <h3>{memberData.loan.title}</h3>
          <Descriptions bordered column={2}>
            {memberData.loan.content.map((item, index) => (
              <Descriptions.Item label={item.label} key={index}>
                {item.description}
              </Descriptions.Item>
            ))}
          </Descriptions>
        </div>
        <div className="application-content">
          <h3>{memberData.disburseAccount.title}</h3>
          <Descriptions bordered column={2}>
            {memberData.disburseAccount.content.map((item, index) => (
              <Descriptions.Item label={item.label} key={index}>
                {item.description}
              </Descriptions.Item>
            ))}
          </Descriptions>
        </div>
        <div className="application-content">
          <h3>{memberData.document.title}</h3>
          <Table
            dataSource={memberData.document.content}
            rowKey={(record) => record.documentType + record.identityType} // Set unique key
            pagination={false}
          >
            <Table.Column
              title="Identity"
              dataIndex="identityType"
              key="identityType"
            />
            <Table.Column
              title="File Type"
              dataIndex="documentType"
              key="documentType"
            />
            <Table.Column
              title="File Preview"
              dataIndex="url"
              key="url"
              render={(url) => (
                <AntdImage
                  width={80}
                  src={url}
                  style={{ borderRadius: "4px" }}
                  // Handle broken image fallback
                  fallback="https://via.placeholder.com/80?text=No+Image"
                />
              )}
            />
          </Table>
        </div>
        <div className="application-content">
          <h3>{memberData.garantor.title}</h3>
          <ol>
            {memberData.garantor.content.map((guarantorArray, index) => {
              const nameObj = guarantorArray.find(
                (obj) => obj.label === "Guarantor Name",
              );

              return (
                <li key={index}>
                  <Button
                    type="link"
                    onClick={() => setSelectedData(guarantorArray)}
                  >
                    {nameObj ? nameObj.description : `Guarantor ${index + 1}`}
                  </Button>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="application-content">
          <h3>{memberData.contact.title}</h3>
          <ol>
            {memberData.contact.content.map((contactArray, index) => {
              const nameObj = contactArray.find(
                (obj) => obj.label === "Contact Name",
              );

              return (
                <li key={index}>
                  <Button
                    type="link"
                    onClick={() => setSelectedData(contactArray)}
                  >
                    {nameObj ? nameObj.description : `Contact ${index + 1}`}
                  </Button>
                </li>
              );
            })}
          </ol>
        </div>
      </Show>
      {/* Detail modal */}
      <Modal
        title="Contact Details"
        open={!!selectedData}
        onCancel={() => setSelectedData(null)}
        footer={null}
        width="80%"
      >
        {selectedData && (
          <Descriptions bordered column={1} size="small">
            {selectedData.map((item: any, index: number) => (
              <Descriptions.Item label={item.label} key={index}>
                {item.description}
              </Descriptions.Item>
            ))}
          </Descriptions>
        )}
      </Modal>
    </>
  );
};
