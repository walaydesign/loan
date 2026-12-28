import { Show, useForm } from "@refinedev/antd";
import React, { useState } from "react";
import { Typography } from "antd";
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

export const ProcessingShow = () => {
  const { form, formProps } = useForm();

  const [activeModal, setActiveModal] = useState<string | null>(null);
  const closeModal = () => setActiveModal(null);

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
          label: "Product",
          description: "Product Name",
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
    product: {
      title: "Mobile Phone Product Information",
      content: [
        {
          label: "Phone Brand",
          description: "Brand Name",
        },
        {
          label: "Phone Model",
          description: "Model Name",
        },
        {
          label: "Remarks",
          description: "Remarks here",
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
  const [selectedData, setSelectedData] = useState<any>(null);

  // Loan review form data and calculation
  const formValues = Form.useWatch([], form);
  const SCORE_MAP: Record<string, any> = {
    age: {
      "age20-30": { male: 2, female: 2 },
      "age30-50": { male: 3, female: 3 },
      above50: { male: 0, female: 0 },
    },
    education: {
      junior: { male: 0, female: 0 },
      senior: { male: 1, female: 1 },
      undergrate: { male: 2, female: 2 },
      master: { male: 3, female: 3 },
    },
    career: {
      "career-1": 15,
      "career-2": 15,
      "career-3": 15,
      "career-4": 10,
      "career-5": 5,
      "career-6": 0,
    },
    familyState: {
      "familyState-1": -5,
      "familyState-2": 5,
      "familyState-3": 5,
      "familyState-4": 0,
    },
    salary: {
      "salary-1": 25,
      "salary-2": 20,
      "salary-3": 15,
      "salary-4": 15,
      "salary-5": 10,
      "salary-6": 10,
      "salary-7": 0,
    },
    estate: {
      "estate-1": 10,
      "estate-2": 5,
      "estate-3": 0,
      "estate-4": -3,
    },
    workingTime: {
      "workingTime-1": 15,
      "workingTime-2": 10,
      "workingTime-3": 5,
      "workingTime-4": -5,
      "workingTime-5": -10,
    },
    saving: {
      "saving-1": 5,
      "saving-2": 3,
      "saving-3": 0,
    },
    loanState: {
      "loanState-1": -15,
      "loanState-2": -10,
      "loanState-3": 5,
      "loanState-4": 6,
      "loanState-5": 8,
      "loanState-6": 10,
    },
    creditCard: {
      "creditCard-1": 7,
      "creditCard-2": 5,
      "creditCard-3": 3,
      "creditCard-4": -7,
      "creditCard-5": -3,
    },
    law: {
      "law-1": -15,
      "law-2": -100,
      "law-3": +10,
      "law-4": 0,
    },
    ccis: {
      "ccis-1": -20,
      "ccis-2": -15,
      "ccis-3": -10,
      "ccis-4": 0,
      "ccis-5": 10,
    },
    creditRating: {
      "creditRating-1": 10,
      "creditRating-2": 0,
      "creditRating-3": -10,
    },
    motorcycle: {
      "motorcycle-1": 5,
      "motorcycle-2": 3,
      "motorcycle-3": 0,
    },
  };
  const totalScore = React.useMemo(() => {
    // Return 0 if formValues not yet captured
    if (!formValues) return 0;

    // Use type assertion to tell TS these string properties exist
    const { gender, ...restValues } = formValues as any;

    // Default to male if gender not yet selected
    const currentGender = gender || "male";

    let total = 0;

    // Iterate restValues (all options except gender)
    Object.keys(restValues).forEach((fieldName) => {
      const selectedValue = restValues[fieldName];

      // Look up field config from SCORE_MAP
      const fieldConfig = SCORE_MAP[fieldName];
      if (!fieldConfig) return;

      // Get the score for the selected option
      const scoreValue = fieldConfig[selectedValue];

      if (scoreValue !== undefined) {
        if (typeof scoreValue === "object") {
          // Handle gender-dependent fields (age, education)
          total += scoreValue[currentGender as "male" | "female"] || 0;
        } else {
          // Handle pure numeric fields (career, salary, familyState...)
          total += scoreValue;
        }
      }
    });

    return total;
  }, [formValues]);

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
    <>
      <Show title="Credit Review" headerButtons={() => null} breadcrumb={false}>
        <div className="row">
          <div className="col-md-4">
            <Button
              style={{ width: "100%", padding: "40px 20px", fontSize: "18px" }}
              onClick={() => setActiveModal("application")}
            >
              Application Data
            </Button>
          </div>
          <div className="col-md-4">
            <Button
              style={{ width: "100%", padding: "40px 20px", fontSize: "18px" }}
              onClick={() => setActiveModal("review")}
            >
              Loan Review Form
            </Button>
          </div>
          <div className="col-md-4">
            <Button
              style={{ width: "100%", padding: "40px 20px", fontSize: "18px" }}
              onClick={() => setActiveModal("approval")}
            >
              Approval Confirmation
            </Button>
          </div>
        </div>
      </Show>

      {/* Application Data */}
      <Modal
        title="Application Data"
        open={activeModal === "application"}
        onCancel={closeModal}
        width="80%"
      >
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
          <h3>{memberData.product.title}</h3>
          <Descriptions bordered column={2}>
            {memberData.product.content.map((item, index) => (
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
      </Modal>

      {/* Detail modal */}
      <Modal
        title="Guarantor Details"
        open={!!selectedData}
        onCancel={() => setSelectedData(null)}
        footer={null}
        width="80%"
      >
        {selectedData && (
          <Descriptions bordered column={1} size="small">
            {/* selectedData is an array [{label:..., description:...}, ...] */}
            {selectedData.map((item: any, index: number) => (
              <Descriptions.Item label={item.label} key={index}>
                {item.description}
              </Descriptions.Item>
            ))}
          </Descriptions>
        )}
      </Modal>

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

      {/* Loan Review Form */}
      <Modal
        title="Loan Review Form"
        open={activeModal === "review"}
        onCancel={() => setActiveModal(null)}
        width="80%"
      >
        <Form
          {...formProps}
          form={form}
          initialValues={{ gender: "male" }}
          className="review-form"
        >
          <Form.Item label="Gender" name="gender">
            <Radio.Group optionType="button" buttonStyle="solid">
              <Radio value="male">Male</Radio>
              <Radio value="female">Female</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Age" name="age">
            <Radio.Group>
              <Radio value="age20-30">20~30 years old</Radio>
              <Radio value="age30-50">30~50 years old</Radio>
              <Radio value="above50">Over 50 years old</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Education Level" name="education">
            <Radio.Group>
              <Radio value="junior">Junior High School or below</Radio>
              <Radio value="senior">Senior High School / Vocational</Radio>
              <Radio value="undergrate">University</Radio>
              <Radio value="master">Graduate School or above</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Occupation" name="career">
            <Radio.Group>
              <Radio value="career-1">Military / Government / Teaching / State-owned Enterprise</Radio>
              <Radio value="career-2">
                Professionals (Doctor, Lawyer, Accountant, Architect, etc.)
              </Radio>
              <Radio value="career-3">Listed/OTC Company Employee (Top 1000)</Radio>
              <Radio value="career-4">SME Owner</Radio>
              <Radio value="career-5">Regular Employee (with/without license, incl. guarantor)</Radio>
              <Radio value="career-6">Hourly Worker without Labor/Health Insurance</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Family Status" name="familyState">
            <Radio.Group>
              <Radio value="familyState-1">Married with 3+ children</Radio>
              <Radio value="familyState-2">Married with 1-2 children</Radio>
              <Radio value="familyState-3">Married without children</Radio>
              <Radio value="familyState-4">Single</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Annual / Monthly Salary" name="salary">
            <Radio.Group>
              <Radio value="salary-1">2M+ / 150K+</Radio>
              <Radio value="salary-2">1M / 100K</Radio>
              <Radio value="salary-3">800K / 70K</Radio>
              <Radio value="salary-4">600K / 50K</Radio>
              <Radio value="salary-5">400K / 35K</Radio>
              <Radio value="salary-6">200K / 20K</Radio>
              <Radio value="salary-7">Under 200K / Under 20K</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Real Estate" name="estate">
            <Radio.Group>
              <Radio value="estate-1">Self or guarantor owns real estate</Radio>
              <Radio value="estate-2">Family member (parents, spouse, grandparents) owns real estate</Radio>
              <Radio value="estate-3">No real estate, lives with family</Radio>
              <Radio value="estate-4">Currently renting</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Work Experience" name="workingTime">
            <Radio.Group>
              <Radio value="workingTime-1">Over 5 years</Radio>
              <Radio value="workingTime-2">1~5 years</Radio>
              <Radio value="workingTime-3">6 months~1 year</Radio>
              <Radio value="workingTime-4">3~6 months</Radio>
              <Radio value="workingTime-5">Under 3 months</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Investments / Savings" name="saving">
            <Radio.Group>
              <Radio value="saving-1">
                Has investments (fixed deposit/insurance/fund/stock over 6 months with balance 50K+, proof required) OR main account average balance 50K+ (6-month bankbook copy) — either one qualifies
              </Radio>
              <Radio value="saving-2">
                Has investments (fixed deposit/insurance/fund/stock over 6 months with balance 50K+, proof required) OR main account average balance 30K+ (6-month bankbook copy) — either one qualifies
              </Radio>
              <Radio value="saving-3">
                No investments or main account average balance under 10K (6-month bankbook copy)
              </Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Loan Status" name="loanState">
            <Radio.Group>
              <Radio value="loanState-1">
                Total debt 10M+ (incl. current) / or over 80% of salary (latter takes precedence)
              </Radio>
              <Radio value="loanState-2">
                Total debt 8M+ (incl. current) / or over 70% of salary (latter takes precedence)
              </Radio>
              <Radio value="loanState-3">
                Total debt 6M+ (incl. current) / or over 60% of salary (latter takes precedence)
              </Radio>
              <Radio value="loanState-4">
                Total debt 3M~5M (incl. current) / or over 50% of salary (latter takes precedence)
              </Radio>
              <Radio value="loanState-5">
                Total debt 1M~3M (incl. current) / or over 40% of salary (latter takes precedence)
              </Radio>
              <Radio value="loanState-6">
                Total debt under 1M (incl. current) / or under 30% of salary (latter takes precedence)
              </Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Credit Card" name="creditCard">
            <Radio.Group>
              <Radio value="creditCard-1">
                Credit card (Platinum or above) with limit 200K+, payments on time
              </Radio>
              <Radio value="creditCard-2">
                Credit card (Platinum or above) with limit 100K~200K, payments on time
              </Radio>
              <Radio value="creditCard-3">
                Credit card (Platinum or above) with limit 10K~100K, payments on time
              </Radio>
              <Radio value="creditCard-4" className="pay-unsual">
                Irregular payments
                <Select
                  placeholder="Please select"
                  options={[
                    { value: "late", label: "Late Payment" },
                    { value: "cycle", label: "Revolving" },
                    { value: "notpay", label: "No Payment" },
                    { value: "lowest", label: "Minimum Payment" },
                    { value: "installment", label: "Installment" },
                  ]}
                />
              </Radio>
              <Radio value="creditCard-7">No credit card</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Legal Query" name="law">
            <Radio.Group>
              <Radio value="law-1">Has court ruling, payment order, debt rehabilitation, or mediation within past year</Radio>
              <Radio value="law-2">Criminal record (drug use, fraud, murder, etc.)</Radio>
              <Radio value="law-3">No record</Radio>
              <Radio value="law-4">Multiple persons with same name, cannot determine</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="CCIS Query" name="ccis">
            <Radio.Group>
              <Radio value="ccis-1">3+ submissions within 1 month</Radio>
              <Radio value="ccis-2">Under 3 submissions within 1 month</Radio>
              <Radio value="ccis-3">3+ submissions within 3 months</Radio>
              <Radio value="ccis-4">Under 3 submissions within 3 months</Radio>
              <Radio value="ccis-5">No submissions in the past year</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Credit Rating" name="creditRating">
            <Radio.Group>
              <Radio value="creditRating-1">
                Loan repayment (mortgage, personal, car loan) is normal
              </Radio>
              <Radio value="creditRating-2">Loan repayment has delays</Radio>
              <Radio value="creditRating-3">
                Has credit issues (legal collection, mediation, etc.)
              </Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item label="Motorcycle Condition (Hongjie System)" name="motorcycle">
            <Radio.Group>
              <Radio value="motorcycle-1">New vehicle within 3 years</Radio>
              <Radio value="motorcycle-2">3~5 year vehicle</Radio>
              <Radio value="motorcycle-3">Vehicle over 5 years</Radio>
            </Radio.Group>
          </Form.Item>
          <div
            style={{
              marginTop: 20,
              padding: 24,
              background: "#f5f5f5",
              borderRadius: 12,
            }}
          >
            <Title level={4} style={{ margin: 0 }}>
              Current Total Score: {totalScore}
            </Title>
          </div>
        </Form>
      </Modal>

      {/* Modal 3: Approval Confirmation */}
      <Modal
        title="Approval Confirmation"
        open={activeModal === "approval"}
        onCancel={closeModal}
        width="80%"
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
      </Modal>
    </>
  );
};
