import { Create, useForm, useModalForm } from "@refinedev/antd";
import React, { useState } from "react";
import {
  Form,
  Input,
  DatePicker,
  Table,
  Select,
  message,
  Space,
  Cascader,
  Button,
  Radio,
  Upload,
  Modal,
  Checkbox,
} from "antd";
import {
  UploadOutlined,
  DeleteOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import { useEffect } from "react";

// Interface for file table display
interface IFileRecord {
  id: number;
  personType: string;
  fileType: string;
  fileName: string;
}

// Interface for the entire form fields
interface ISecondForm {
  caseNum?: string;
  identity?: string;
  applicant?: string;
  loanNum?: string;
  payment?: string;
  period?: string;
  personType?: string;
  fileType?: string;
  idCard?: any[];
  existingLoans?: {
    category: string;
    bankName: string;
    principal: string;
    monthlyPayment: string;
  }[];
  [key: string]: any;
}

export const SecondCreate = () => {
  // Form data
  const { formProps, saveButtonProps, form } = useForm<ISecondForm>({
    onMutationSuccess: () => {
      message.success("Saved successfully, returning to list...");
    },
  });
  useEffect(() => {
    form.setFieldsValue({
      caseNum: "123456",
      identity: "Q123456789",
      existingLoans: [{}], // Default one empty row
    });
  }, [form]);

  const addressOptions = [
    {
      value: "taipei",
      label: "Taipei City",
      children: [
        { value: "daan", label: "Da'an District" },
        { value: "xinyi", label: "Xinyi District" },
      ],
    },
    {
      value: "taichung",
      label: "Taichung City",
      children: [{ value: "xitun", label: "Xitun District" }],
    },
  ];

  const handleTempSave = async () => {
    try {
      const values = form.getFieldsValue();
      console.log("Draft data:", values);
      // Implement draft save logic here, e.g. call a separate API or save to LocalStorage
      message.info("Data has been saved as draft");
    } catch (error) {
      message.error("Draft save failed");
    }
  };

  // Upload files
  const [fileData, setFileData] = useState<any[]>([]);
  const handleAddFile = () => {
    const values = form.getFieldsValue() as any;
    console.log("Current form values:", values);

    // Basic validation: ensure both fields are selected
    if (!values.personType || !values.fileType) {
      message.warning("Please select person type and file type first");
      return;
    }

    // Get the current file name from the Upload component (if uploaded)
    const fileName = values.idCard?.[0]?.name || "No file uploaded";

    // Create a new record
    const newItem: IFileRecord = {
      id: Date.now(),
      personType: values.personType === "applicant" ? "Applicant" : "Guarantor",
      fileType: values.fileType, // Consider mapping to display label
      fileName: fileName,
    };

    setFileData([...fileData, newItem]);
    message.success("Added to list");

    // Option: clear upload fields after adding
    form.setFieldsValue({
      fileType: undefined,
      idCard: [],
    });
  };

  // Delete function
  const handleFileDelete = (id: number) => {
    setFileData(fileData.filter((item) => item.id !== id));
  };

  // File table column definitions
  const fileColumns = [
    { title: "Person Type", dataIndex: "personType", key: "personType" },
    { title: "File Type", dataIndex: "fileType", key: "fileType" },
    { title: "File Name", dataIndex: "fileName", key: "fileName" },
    {
      title: "Actions",
      key: "action",
      render: (_: any, record: IFileRecord) => (
        <Button
          type="text"
          danger
          icon={<DeleteOutlined />}
          onClick={() => handleFileDelete(record.id)}
        >
          Delete
        </Button>
      ),
    },
  ];

  // Calculate interest rate
  function calculateRate(nper: number, pmt: number, pv: number, guess = 0.01) {
    const epsMax = 1e-10;
    const iterMax = 100;

    let rate = guess;

    for (let i = 0; i < iterMax; i++) {
      let t1 = Math.pow(1 + rate, nper);
      let f = pv * t1 + (pmt * (t1 - 1)) / rate;

      let df =
        pv * nper * Math.pow(1 + rate, nper - 1) +
        pmt *
          ((nper * Math.pow(1 + rate, nper - 1)) / rate -
            (t1 - 1) / (rate * rate));

      let newRate = rate - f / df;

      if (Math.abs(newRate - rate) < epsMax) {
        rate = newRate;
        break;
      }

      rate = newRate;
    }

    return rate;
  }

  // Inside SecondCreate component
  const [displayRate, setDisplayRate] = useState<string>("0");

  const handleCalculateRate = () => {
    const values = form.getFieldsValue() as ISecondForm;

    const loanNumValue = values.loanNum || "0";
    const paymentValue = values.payment || "0";
    const periodValue = values.period || "";

    const pv = parseFloat(loanNumValue);
    const pmt = parseFloat(paymentValue);

    const n = periodValue ? parseInt(periodValue.replace("months", "")) : 0;
    console.log(n);

    if (!pv || !pmt || !n) {
      message.error("Please enter the complete loan amount, term, and monthly payment");
      return;
    }

    const monthlyRate = calculateRate(n, -pmt, pv);
    const annualRate = monthlyRate * 12 * 100;

    setDisplayRate(annualRate.toFixed(2));
  };

  // Guarantor data
  // Maintain guarantor list
  const [guarantors, setGuarantors] = useState<any[]>([]);
  // Control modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Dedicated Form instance for modal
  const [modalForm] = Form.useForm();
  // State to track which record is being edited
  const [editingKey, setEditingKey] = useState<number | null>(null);

  // Open edit modal
  const handleGuarantorEdit = (record: any) => {
    setEditingKey(record.key); // Record which entry is being edited
    modalForm.setFieldsValue(record); // Fill form with the entry's data
    setIsModalOpen(true);
  };

  // Confirm button logic
  const handleConfirm = async () => {
    try {
      const values = await modalForm.validateFields();

      if (editingKey !== null) {
        // --- Edit mode ---
        setGuarantors((prev) =>
          prev.map((item) =>
            item.key === editingKey ? { ...item, ...values } : item,
          ),
        );
        message.success("Guarantor data updated");
      } else {
        // --- Add mode ---
        setGuarantors([...guarantors, { ...values, key: Date.now() }]);
        message.success("Guarantor added");
      }

      setIsModalOpen(false);
      setEditingKey(null);
      modalForm.resetFields();
    } catch (error) {
      console.log("Validation failed:", error);
    }
  };

  // Delete guarantor
  const handleGuarantorDelete = (key: number) => {
    setGuarantors(guarantors.filter((item) => item.key !== key));
  };

  // Guarantor table column definitions
  const guarantorColumns = [
    { title: "Name", dataIndex: "guarantorName", key: "guarantorName" },
    { title: "Relationship", dataIndex: "relationship", key: "relationship" },
    { title: "Phone", dataIndex: "guarantorPhone", key: "guarantorPhone" },
    {
      title: "Actions",
      key: "action",
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button type="link" onClick={() => handleGuarantorEdit(record)}>
            Edit
          </Button>
          <Button
            type="link"
            danger
            onClick={() => handleGuarantorDelete(record.key)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  // Contact data
  // 1. State management
  const [contacts, setContacts] = useState<any[]>([]); // Contact list
  const [isContactModalOpen, setIsContactModalOpen] = useState(false); // Modal toggle
  const [editingContactKey, setEditingContactKey] = useState<number | null>(
    null,
  ); // Key of the record being edited
  const [contactForm] = Form.useForm(); // Dedicated Form for modal

  // 2. Open modal (add/edit)
  const openContactModal = (record?: any) => {
    if (record) {
      // Edit mode
      setEditingContactKey(record.key);
      contactForm.setFieldsValue(record);
    } else {
      // Add mode
      setEditingContactKey(null);
      contactForm.resetFields();
    }
    setIsContactModalOpen(true);
  };

  // 3. Confirm button in modal
  const handleContactConfirm = async () => {
    try {
      const values = await contactForm.validateFields();

      if (editingContactKey !== null) {
        // Execute update
        setContacts((prev) =>
          prev.map((item) =>
            item.key === editingContactKey ? { ...item, ...values } : item,
          ),
        );
        message.success("Contact data updated");
      } else {
        // Execute add
        setContacts([...contacts, { ...values, key: Date.now() }]);
        message.success("Contact added");
      }

      setIsContactModalOpen(false);
      contactForm.resetFields();
    } catch (error) {
      console.log("Validation failed:", error);
    }
  };

  // 4. Delete contact
  const handleContactDelete = (key: number) => {
    setContacts(contacts.filter((item) => item.key !== key));
    message.info("Contact deleted");
  };

  // 5. Contact table column definitions
  const contactColumns = [
    { title: "Contact Name", dataIndex: "contactName", key: "contactName" },
    {
      title: "Relationship",
      dataIndex: "contactRelationship",
      key: "contactRelationship",
      render: (val: string, record: any) =>
        val === "relation-2"
          ? `Other (${record.contactOtherRelationship})`
          : val,
    },
    { title: "Mobile Phone", dataIndex: "contactPhone", key: "contactPhone" },
    {
      title: "Actions",
      key: "action",
      width: 150,
      render: (_: any, record: any) => (
        <Space size="small">
          <Button type="link" onClick={() => openContactModal(record)}>
            Edit
          </Button>
          <Button
            type="link"
            danger
            onClick={() => handleContactDelete(record.key)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Create
      title="New Second Mortgage"
      breadcrumb={false}
      footerButtons={() => (
        <Space>
          <Button onClick={handleTempSave}>Save Draft</Button>
          <Button {...saveButtonProps} type="primary">
            Add
          </Button>
        </Space>
      )}
      headerButtons={<Button>Export PDF</Button>}
    >
      <Form {...formProps} layout="vertical" className="create-form">
        <div className="create-form-wrapper">
          <h2>Applicant Basic Information</h2>
          <div className="row">
            <div className="col-md-6">
              <Form.Item label={"Case No."} name={"caseNum"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"ID Number"} name={"identity"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Applicant Name"} name={"applicant"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Mobile Phone"} name={"phone"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"ID Issue Date"} name={"date"}>
                <DatePicker placeholder="Please select" />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"ID Issue Location"} name={"place"}>
                <Select
                  placeholder="Please select"
                  options={[
                    { value: "taipeiCity", label: "Taipei City" },
                    { value: "newTaipeiCity", label: "New Taipei City" },
                    { value: "Taoyuan", label: "Taoyuan City" },
                  ]}
                />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"ID Reissue Type"} name={"idType"}>
                <Select
                  placeholder="Please select"
                  options={[
                    { value: "reissue", label: "Reissue" },
                    { value: "renew", label: "Renewal" },
                  ]}
                />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Date of Birth"} name={"birthday"}>
                <DatePicker placeholder="Please select" />
              </Form.Item>
            </div>
            <div className="col-12">
              <div className="create-form-item">
                <label>Contact Address</label>
                <Space.Compact style={{ width: "100%" }} className="address">
                  <div className="row">
                    <div className="col-md-4">
                      <Form.Item name={["address", "area"]} noStyle>
                        <Cascader
                          options={addressOptions}
                          placeholder="Please select city/district"
                        />
                      </Form.Item>
                    </div>
                    <div className="col-md-8">
                      <Form.Item name={["address", "street"]} noStyle>
                        <Input placeholder="Detailed address" />
                      </Form.Item>
                    </div>
                  </div>
                </Space.Compact>
              </div>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Household Phone"} name={"homePhone"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Company Name"} name={"company"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Monthly Salary"} name={"salary"}>
                <Select
                  placeholder="Please select"
                  options={[
                    { value: "3to4k", label: "3~4k" },
                    { value: "4to5k", label: "4~5k" },
                    { value: "5to6k", label: "5~6k" },
                  ]}
                />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Company Phone"} name={"companyPhone"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <div className="row">
                <div className="col-6">
                  <Form.Item label={"Work Experience"} name={"workingYear"}>
                    <Select
                      placeholder="Please select"
                      options={[
                        { value: "1", label: "1 year" },
                        { value: "1-3", label: "1-3 years" },
                        { value: "3-5", label: "3-5 years" },
                      ]}
                    />
                  </Form.Item>
                </div>
                <div className="col-6">
                  <Form.Item label={"Attachment"} name={"workingYear"}>
                    <Select
                      placeholder="Please select"
                      options={[
                        { value: "yes", label: "Yes" },
                        { value: "no", label: "No" },
                      ]}
                    />
                  </Form.Item>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <Form.Item label={"Loan Amount"} name={"loanNum"}>
                <Input id="loan-price" />
              </Form.Item>
            </div>
            <div className="d-flex flex-wrap">
              <div className="row installment-wrap">
                <div className="col-md-4">
                  <Form.Item label={"Installment Plan"} name={"plan"}>
                    <Select
                      placeholder="Please select"
                      options={[
                        { value: "plan1", label: "Plan 1" },
                        { value: "plan2", label: "Plan 2" },
                        { value: "plan3", label: "Plan 3" },
                      ]}
                    />
                  </Form.Item>
                </div>
                <div className="col-md-4">
                  <Form.Item label={"Installment Term"} name={"period"}>
                    <Select
                      placeholder="Please select"
                      id="installment-month"
                      options={[
                        { value: "12months", label: "12 months" },
                        { value: "18months", label: "18 months" },
                        { value: "24months", label: "24 months" },
                        { value: "30months", label: "30 months" },
                        { value: "36months", label: "36 months" },
                        { value: "42months", label: "42 months" },
                        { value: "48months", label: "48 months" },
                        { value: "54months", label: "54 months" },
                        { value: "60months", label: "60 months" },
                        { value: "66months", label: "66 months" },
                        { value: "72months", label: "72 months" },
                        { value: "78months", label: "78 months" },
                        { value: "84months", label: "84 months" },
                      ]}
                    />
                  </Form.Item>
                </div>
                <div className="col-md-4">
                  <Form.Item label={"Monthly Payment"} name={"payment"}>
                    <Input />
                  </Form.Item>
                </div>
              </div>
              <div className="rate create-form-item">
                <label htmlFor="">Interest Rate</label>
                <div className="rate-wrapper">
                  <p>
                    <span id="rate">{displayRate}</span>%
                  </p>
                  <Button
                    type="primary"
                    onClick={handleCalculateRate}
                    htmlType="button"
                  >
                    Calculate
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <h3>Property Information</h3>
          <div className="row">
            <div className="col-12">
              <div className="create-form-item">
                <label>Property Address</label>
                <Space.Compact style={{ width: "100%" }} className="address">
                  <div className="row">
                    <div className="col-md-4">
                      <Form.Item name={["address", "area"]} noStyle>
                        <Cascader
                          options={addressOptions}
                          placeholder="Please select city/district"
                        />
                      </Form.Item>
                    </div>
                    <div className="col-md-8">
                      <Form.Item name={["address", "street"]} noStyle>
                        <Input placeholder="Detailed address" />
                      </Form.Item>
                    </div>
                  </div>
                </Space.Compact>
              </div>
            </div>
            <div className="col-6">
              <Form.Item label={"Property Type"} name={"houe-type"}>
                <Select
                  placeholder="Please select"
                  id="installment-month"
                  options={[
                    { value: "apartment", label: "Apartment" },
                    { value: "store", label: "Storefront" },
                    { value: "building", label: "High-rise Apartment" },
                    { value: "ensuite", label: "Studio Suite" },
                    { value: "factory", label: "Factory/Office" },
                    { value: "storehouse", label: "Warehouse" },
                    { value: "office", label: "Office Building" },
                    { value: "living", label: "Residential Building" },
                    { value: "factory2", label: "Factory" },
                    { value: "farm", label: "Farm House" },
                  ]}
                />
              </Form.Item>
            </div>
            <div className="col-6">
              <Form.Item label={"Property Valuation"} name={"houe-price"}>
                <Input placeholder="Property Valuation" />
              </Form.Item>
            </div>
          </div>
          <h3>Loan Structure</h3>
          <div className="row">
            <div className="col-lg-4">
              <Form.Item label={"1st Mortgage Bank"} name={"houe-type"}>
                <Input placeholder="1st Mortgage Bank" />
              </Form.Item>
            </div>
            <div className="col-lg-4">
              <Form.Item label={"1st Mortgage Remaining Principal"} name={"houe-price"}>
                <Input placeholder="1st Mortgage Remaining Principal" />
              </Form.Item>
            </div>
            <div className="col-lg-4">
              <Form.Item label={"2nd Mortgage Application Amount"} name={"houe-price"}>
                <Input placeholder="2nd Mortgage Application Amount" />
              </Form.Item>
            </div>
          </div>
          <h3>Active Loan Information</h3>
          <div className="loan-info">
            <Form.List name="existingLoans">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <div
                      key={key}
                      className="existing-item"
                      style={{
                        marginBottom: 16,
                        borderBottom: "1px dashed #eee",
                        paddingBottom: 16,
                      }}
                    >
                      <Form.Item
                        {...restField}
                        className="existing-info"
                        name={[name, "category"]}
                        label="Category"
                        rules={[{ message: "Please select a category" }]}
                      >
                        <Select placeholder="Please select">
                          <Select.Option value="personal">Personal Loan</Select.Option>
                          <Select.Option value="car">Car Loan</Select.Option>
                          <Select.Option value="house">Mortgage</Select.Option>
                          <Select.Option value="product">Product Loan</Select.Option>
                          <Select.Option value="pawn">Pawn Shop</Select.Option>
                        </Select>
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        className="existing-info bank"
                        name={[name, "bankName"]}
                        label="Bank/Company"
                        rules={[{ message: "Please enter a name" }]}
                      >
                        <Input placeholder="Name" />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        className="existing-info"
                        name={[name, "principal"]}
                        label="Loan Principal"
                      >
                        <Input placeholder="Principal amount" />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        className="existing-info"
                        name={[name, "period"]}
                        label="Term (months)"
                        rules={[{ message: "Please select a term" }]}
                      >
                        <Select
                          placeholder="Please select"
                          options={[
                            { value: "12months", label: "12 months" },
                            { value: "18months", label: "18 months" },
                            { value: "24months", label: "24 months" },
                            { value: "30months", label: "30 months" },
                            { value: "36months", label: "36 months" },
                            { value: "42months", label: "42 months" },
                            { value: "48months", label: "48 months" },
                            { value: "54months", label: "54 months" },
                            { value: "60months", label: "60 months" },
                            { value: "66months", label: "66 months" },
                            { value: "72months", label: "72 months" },
                            { value: "78months", label: "78 months" },
                            { value: "84months", label: "84 months" },
                          ]}
                        ></Select>
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        className="existing-info"
                        name={[name, "monthlyPayment"]}
                        label="Monthly Payment"
                      >
                        <Input placeholder="Monthly payment amount" />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, "prove"]}
                        className="prove"
                      >
                        <Checkbox>Payment Proof</Checkbox>
                      </Form.Item>
                      <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => remove(name)}
                        className="paying-btn"
                      />
                    </div>
                  ))}
                  <Form.Item>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                    >
                      Add Loan Entry
                    </Button>
                  </Form.Item>
                </>
              )}
            </Form.List>
          </div>
          <h3>Disbursement Account Information</h3>
          <div className="row">
            <div className="col-md-4">
              <Form.Item label={"Account Holder Name"} name={"disburseName"}>
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-4">
              <Form.Item
                label={"Account Holder ID Number"}
                name={"disburseAccountId"}
              >
                <Input />
              </Form.Item>
            </div>
            <div className="col-md-4">
              <Form.Item label={"Relationship to Applicant"} name={"disburseRelation"}>
                <Select
                  placeholder="Please select"
                  id="disburseRelation"
                  options={[
                    { value: "relation-1", label: "Self" },
                    { value: "relation-2", label: "Other Relative" },
                    { value: "relation-3", label: "Spouse's Parents" },
                    { value: "relation-4", label: "Boss" },
                    { value: "relation-5", label: "Spouse" },
                    { value: "relation-6", label: "Classmate" },
                    { value: "relation-7", label: "Shareholder" },
                    { value: "relation-8", label: "Maternal Grandparents" },
                    { value: "relation-9", label: "Grandparents" },
                    { value: "relation-10", label: "Person in Charge" },
                    { value: "relation-11", label: "Grandchildren" },
                    { value: "relation-12", label: "Siblings" },
                    { value: "relation-13", label: "Colleague" },
                    { value: "relation-14", label: "Spouse's Siblings" },
                    { value: "relation-15", label: "Junior High Classmate" },
                    { value: "relation-16", label: "Maternal Grandchildren" },
                    { value: "relation-17", label: "Children" },
                    { value: "relation-18", label: "Boyfriend/Girlfriend" },
                  ]}
                />
              </Form.Item>
            </div>
            <div className="col-md-6">
              <label htmlFor="">Bank Information</label>
              <div className="row">
                <div className="col-6">
                  <Form.Item name={"bankNum"}>
                    <Input placeholder="Bank Code" />
                  </Form.Item>
                </div>
                <div className="col-6">
                  <Form.Item name={"bankName"}>
                    <Input placeholder="Bank Name" />
                  </Form.Item>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <label htmlFor="">Branch Information</label>
              <div className="row">
                <div className="col-6">
                  <Form.Item name={"branchNum"}>
                    <Input placeholder="Branch Code" />
                  </Form.Item>
                </div>
                <div className="col-6">
                  <Form.Item name={"branchName"}>
                    <Input placeholder="Branch Name" />
                  </Form.Item>
                </div>
              </div>
            </div>
            <div className="col-12">
              <Form.Item label={"Account Number"} name={"disburseAccount"}>
                <Input />
              </Form.Item>
            </div>
          </div>
        </div>
        <div className="create-form-wrapper">
          <h2>Upload Files</h2>
          <div style={{ marginBottom: 20 }}>
            <h4>Uploaded Files</h4>
            <Table
              dataSource={fileData}
              columns={fileColumns}
              rowKey="id"
              pagination={false}
              size="small"
            />
          </div>
          <h3>Document Information</h3>
          <div className="row">
            <div className="col-md-6">
              <div className="file-person">
                <Form.Item label="Person Type" name="personType">
                  <Radio.Group>
                    <Radio value="applicant">Applicant</Radio>
                    <Radio value="guarantor">Guarantor</Radio>
                  </Radio.Group>
                </Form.Item>
                <Form.Item name="guarantor" className="guarantor">
                  <Select
                    placeholder="Please select"
                    options={[
                      { value: "guarantor1", label: "Guarantor 1" },
                      { value: "guarantor2", label: "Guarantor 2" },
                      { value: "guarantor3", label: "Guarantor 3" },
                    ]}
                  />
                </Form.Item>
              </div>
            </div>
            <div className="col-md-6">
              <Form.Item label={"File Type"} name={"fileType"}>
                <Select
                  placeholder="Please select"
                  options={[
                    { value: "ID-front", label: "ID Card (Front)" },
                    { value: "ID-back", label: "ID Card (Back)" },
                    { value: "student-front", label: "Student ID (Front)" },
                    { value: "student-back", label: "Student ID (Back)" },
                    { value: "military-front", label: "Military ID (Front)" },
                    { value: "military-back", label: "Military ID (Back)" },
                    { value: "health-driver-front", label: "Health Card or Driver License (Front)" },
                    { value: "health-driver-back", label: "Health Card or Driver License (Back)" },
                    { value: "bankbook-cover", label: "Bankbook Cover" },
                    {
                      value: "6months-transactions",
                      label: "Last 6 Months Transactions (Payroll Account Preferred)",
                    },
                    { value: "supplement", label: "Supplemental Document" },
                    { value: "vehicle-registration", label: "Vehicle Registration" },
                    { value: "insurance-data", label: "Labor/Health Insurance Data" },
                    { value: "CCIS", label: "CCIS" },
                    { value: "legal-screenshot", label: "Legal Query Screenshot" },
                    { value: "repayment-record", label: "Previous Loan Repayment Record" },
                  ]}
                />
              </Form.Item>
            </div>
            <div className="col-12">
              <Form.Item
                className="btn-upload"
                name="idCard"
                valuePropName="fileList"
                getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
              >
                <Upload
                  name="file"
                  beforeUpload={() => false}
                  listType="picture"
                  maxCount={1}
                >
                  <Button icon={<UploadOutlined />}>Select File</Button>
                </Upload>
              </Form.Item>
              {/* Fix: added onClick */}
              <Button type="primary" onClick={handleAddFile} htmlType="button">
                Confirm Add to List
              </Button>
            </div>
          </div>
        </div>
        <div className="create-form-wrapper">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <h2 style={{ margin: 0 }}>Guarantor Information</h2>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                setEditingKey(null); // Ensure add mode
                modalForm.resetFields();
                setIsModalOpen(true);
              }}
            >
              Add Guarantor
            </Button>
          </div>

          <Table
            dataSource={guarantors}
            columns={guarantorColumns}
            pagination={false}
            locale={{ emptyText: "No guarantor data" }}
            bordered
          />
        </div>
        {/* --- Add Guarantor Modal --- */}
        <Modal
          title={editingKey !== null ? "Edit Guarantor" : "Add Guarantor"}
          open={isModalOpen}
          onOk={handleConfirm}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingKey(null);
          }}
          width={1000} // Set width for good form layout
          okText="Confirm"
          cancelText="Cancel"
        >
          <Form
            form={modalForm}
            layout="vertical"
            className="create-form-wrapper"
          >
            <div className="row">
              <div className="col-md-6">
                <Form.Item label={"Guarantor Name"} name={"guarantorName"}>
                  <Input />
                </Form.Item>
              </div>
              <div className="col-md-6">
                <div className="create-form-item">
                  <label htmlFor="">Relationship</label>
                  <div className="relationship row">
                    <div className="col-md-4">
                      <Form.Item name="relationship">
                        <Select
                          placeholder="Please select"
                          options={[
                            { value: "other-relative", label: "Other Relative" },
                            { value: "spouse-parents", label: "Spouse's Parents" },
                            { value: "boss", label: "Boss" },
                            { value: "spouse", label: "Spouse" },
                            { value: "classmate", label: "Classmate" },
                            { value: "shareholder", label: "Shareholder" },
                            { value: "maternal-grandparents", label: "Maternal Grandparents" },
                            { value: "grandparents", label: "Grandparents" },
                            { value: "person-in-charge", label: "Person in Charge" },
                            { value: "grandchildren1", label: "Grandchildren" },
                            { value: "siblings", label: "Siblings" },
                            { value: "colleague", label: "Colleague" },
                            {
                              value: "spouse-siblings",
                              label: "Spouse's Siblings",
                            },
                            { value: "junior-high-classmate", label: "Junior High Classmate" },
                            { value: "maternal-grandchildren", label: "Maternal Grandchildren" },
                            { value: "children", label: "Children" },
                            { value: "boyfriend-girlfriend", label: "Boyfriend/Girlfriend" },
                          ]}
                        />
                      </Form.Item>
                    </div>
                    <div className="col-md-8">
                      <Form.Item name="otherRelationship">
                        <Input placeholder="Other guarantor relationship" />
                      </Form.Item>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <Form.Item label={"ID Number"} name={"guarantorId"}>
                  <Input />
                </Form.Item>
              </div>
              <div className="col-md-6">
                <Form.Item label={"ID Issue Date"} name={"guarantorDate"}>
                  <DatePicker placeholder="Please select" />
                </Form.Item>
              </div>
              <div className="col-md-6">
                <Form.Item label={"ID Issue Location"} name={"guarantorPlace"}>
                  <Select
                    placeholder="Please select"
                    options={[
                      { value: "taipeiCity", label: "Taipei City" },
                      { value: "newTaipeiCity", label: "New Taipei City" },
                      { value: "Taoyuan", label: "Taoyuan City" },
                    ]}
                  />
                </Form.Item>
              </div>
              <div className="col-md-6">
                <Form.Item label={"ID Reissue Type"} name={"guarantorIdType"}>
                  <Select
                    placeholder="Please select"
                    options={[
                      { value: "reissue", label: "Reissue" },
                      { value: "renew", label: "Renewal" },
                    ]}
                  />
                </Form.Item>
              </div>
              <div className="col-md-6">
                <Form.Item label={"Date of Birth"} name={"guarantorBirthday"}>
                  <DatePicker placeholder="Please select" />
                </Form.Item>
              </div>
              <div className="col-md-6">
                <Form.Item label={"Mobile Phone"} name={"guarantorPhone"}>
                  <Input />
                </Form.Item>
              </div>
              <div className="col-12">
                <div className="create-form-item">
                  <label>Contact Address</label>
                  <Space.Compact style={{ width: "100%" }} className="address">
                    <div className="row">
                      <div className="col-md-4">
                        <Form.Item
                          name={["guarantorAddress", "guarantorArea"]}
                          noStyle
                        >
                          <Cascader
                            options={addressOptions}
                            placeholder="Please select city/district"
                          />
                        </Form.Item>
                      </div>
                      <div className="col-md-8">
                        <Form.Item
                          name={["guarantorAddress", "guarantorStreet"]}
                          noStyle
                        >
                          <Input placeholder="Detailed address" />
                        </Form.Item>
                      </div>
                    </div>
                  </Space.Compact>
                </div>
              </div>
              <div className="col-12">
                <Form.Item label={"Household Phone"} name={"guarantorHomePhone"}>
                  <Input />
                </Form.Item>
              </div>
              <div className="col-12">
                <div className="create-form-item">
                  <label>Current Residence Address</label>
                  <Space.Compact style={{ width: "100%" }} className="address">
                    <div className="row">
                      <div className="col-md-4">
                        <Form.Item
                          name={[
                            "guarantorCurrentAddress",
                            "guarantorCurrentArea",
                          ]}
                          noStyle
                        >
                          <Cascader
                            options={addressOptions}
                            placeholder="Please select city/district"
                          />
                        </Form.Item>
                      </div>
                      <div className="col-md-8">
                        <Form.Item
                          name={[
                            "guarantorCurrentAddress",
                            "guarantorCurrentStreet",
                          ]}
                          noStyle
                        >
                          <Input placeholder="Detailed address" />
                        </Form.Item>
                      </div>
                    </div>
                  </Space.Compact>
                </div>
              </div>
              <div className="col-md-6">
                <Form.Item label={"Current Residence Phone"} name={"guarantorCurrentPhone"}>
                  <Input />
                </Form.Item>
              </div>
              <div className="col-md-6">
                <Form.Item label={"Company Name"} name={"guarantorCompany"}>
                  <Input />
                </Form.Item>
              </div>
              <div className="col-md-6">
                <Form.Item label={"Company Phone"} name={"guarantorCompanyPhone"}>
                  <Input />
                </Form.Item>
              </div>
              <div className="col-md-6">
                <Form.Item
                  label={"Extension"}
                  name={"guarantorCompanyPhoneExtension"}
                >
                  <Input />
                </Form.Item>
              </div>
            </div>
          </Form>
        </Modal>

        {/* --- Contact List Table --- */}
        <div className="create-form-wrapper" style={{ marginBottom: 32 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <h2 style={{ margin: 0 }}>Contact Information</h2>
            <Button
              type="primary"
              ghost
              icon={<PlusOutlined />}
              onClick={() => openContactModal()}
            >
              Add Contact
            </Button>
          </div>

          <Table
            dataSource={contacts}
            columns={contactColumns}
            pagination={false}
            bordered
            size="small"
            locale={{ emptyText: "No contacts added yet" }}
          />
        </div>

        {/* --- Add/Edit Contact Modal --- */}
        <Modal
          title={editingContactKey !== null ? "Edit Contact" : "Add Contact"}
          open={isContactModalOpen}
          onOk={handleContactConfirm}
          onCancel={() => setIsContactModalOpen(false)}
          width={800}
          okText="Confirm"
          cancelText="Cancel"
          destroyOnClose
        >
          <Form
            form={contactForm}
            layout="vertical"
            style={{ marginTop: 20 }}
            className="create-form-wrapper"
          >
            <div className="row">
              <div className="col-md-6">
                <Form.Item label={"Contact Name"} name={"contactName"}>
                  <Input />
                </Form.Item>
              </div>
              <div className="col-md-6">
                <div className="create-form-item">
                  <label htmlFor="">Relationship</label>
                  <div className="relationship row">
                    <div className="col-md-4">
                      <Form.Item name="contactRelationship">
                        <Select
                          placeholder="Please select"
                          options={[
                            { value: "other-relative", label: "Other Relative" },
                            { value: "spouse-parents", label: "Spouse's Parents" },
                            { value: "boss", label: "Boss" },
                            { value: "spouse", label: "Spouse" },
                            { value: "classmate", label: "Classmate" },
                            { value: "shareholder", label: "Shareholder" },
                            { value: "maternal-grandparents", label: "Maternal Grandparents" },
                            { value: "grandparents", label: "Grandparents" },
                            { value: "person-in-charge", label: "Person in Charge" },
                            { value: "grandchildren", label: "Grandchildren" },
                            { value: "siblings", label: "Siblings" },
                            { value: "colleague", label: "Colleague" },
                            {
                              value: "spouse-siblings",
                              label: "Spouse's Siblings",
                            },
                            { value: "junior-high-classmate", label: "Junior High Classmate" },
                            { value: "maternal-grandchildren", label: "Maternal Grandchildren" },
                            { value: "children", label: "Children" },
                            { value: "boyfriend-girlfriend", label: "Boyfriend/Girlfriend" },
                          ]}
                        />
                      </Form.Item>
                    </div>
                    <div className="col-md-8">
                      <Form.Item name="contactOtherRelationship">
                        <Input placeholder="Other guarantor relationship" />
                      </Form.Item>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <Form.Item label={"Landline Phone"} name={"contactHomePhone"}>
                  <Input />
                </Form.Item>
              </div>
              <div className="col-md-6">
                <Form.Item label={"Mobile Phone"} name={"contactPhone"}>
                  <Input />
                </Form.Item>
              </div>
            </div>
          </Form>
        </Modal>
      </Form>
    </Create>
  );
};
