import { Edit, useForm } from "@refinedev/antd";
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

export const CheckScore = () => {
  const { form, formProps } = useForm();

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

  return (
    <>
      <Edit
        title="Loan Review Form"
        headerButtons={() => null}
        breadcrumb={false}
        footerButtons={() => (
          <Space>
            <Button type="primary">Submit</Button>
          </Space>
        )}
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
      </Edit>
    </>
  );
};
