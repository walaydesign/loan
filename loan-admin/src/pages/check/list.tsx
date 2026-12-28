import {
  DateField,
  List,
  ShowButton,
  useTable,
  EditButton,
} from "@refinedev/antd";
import { type BaseRecord, useNavigation } from "@refinedev/core";
import { Space, Form, Button, Input, Table, DatePicker, Select } from "antd";
import { Link } from "react-router";

// Define data types
interface ICheck {
  id: number;
  orderId: string; // Order No.
  caseId: string; // Case No.
  joint: string; // Joint Credit Check
  applicant: string; // Applicant Name
  applicantId: string; // Applicant ID
  state: string; // Case Status
}

const AccountIcon = () => (
  <img
    src={`data:image/svg+xml;utf8,<svg height="512" viewBox="0 0 32 32" width="512" xmlns="http://www.w3.org/2000/svg" id="fi_2354573"><g id="user_account_people_man" data-name="user, account, people, man"><path d="m23.7373 16.1812a1 1 0 1 0 -1.4062 1.4218 8.9378 8.9378 0 0 1 2.6689 6.397c0 1.2231-3.5059 3-9 3s-9-1.7778-9-3.002a8.9385 8.9385 0 0 1 2.6348-6.3627 1 1 0 1 0 -1.4141-1.4141 10.9267 10.9267 0 0 0 -3.2207 7.7788c0 3.2476 5.667 5 11 5s11-1.7524 11-5a10.92 10.92 0 0 0 -3.2627-7.8188z"></path><path d="m16 17a7 7 0 1 0 -7-7 7.0081 7.0081 0 0 0 7 7zm0-12a5 5 0 1 1 -5 5 5.0059 5.0059 0 0 1 5-5z"></path></g></svg>`}
  />
);

const FormIcon = () => (
  <img
    src={`data:image/svg+xml;utf8,<svg enable-background="new 0 0 32 32" height="512" viewBox="0 0 32 32" width="512" xmlns="http://www.w3.org/2000/svg" id="fi_9316720"><g id="Layer_10"><path d="m8.689 12.535c-.497 0-.9.403-.9.9s.403.9.9.9h9.65c.497 0 .9-.403.9-.9s-.403-.9-.9-.9z"></path><path d="m13.028 17.644h-4.339c-.497 0-.9.403-.9.9s.403.9.9.9h4.339c.497 0 .9-.403.9-.9s-.403-.9-.9-.9z"></path><path d="m12.895 29.1h-6.85c-1.473 0-2.67-1.202-2.67-2.68v-18.23c0-1.478 1.197-2.68 2.67-2.68h1.859v.226c0 1.313 1.068 2.38 2.381 2.38h8.6c1.313 0 2.381-1.067 2.381-2.38v-.226h1.85c1.497 0 2.669 1.177 2.669 2.68v5.13c0 .497.403.9.9.9s.9-.403.9-.9v-5.13c0-2.47-2.005-4.48-4.47-4.48h-1.85v-.23c0-1.313-1.068-2.38-2.381-2.38h-8.6c-1.313 0-2.381 1.067-2.381 2.38v.23h-1.858c-2.465 0-4.471 2.01-4.471 4.48v18.23c0 2.47 2.006 4.48 4.471 4.48h6.85c.497 0 .9-.403.9-.9s-.403-.9-.9-.9zm-3.19-25.62c0-.32.26-.58.58-.58h8.6c.32 0 .58.26.58.58v2.255c0 .32-.26.58-.58.58h-8.6c-.32 0-.58-.26-.58-.58z"></path><path d="m29.47 17.358c-1.232-1.233-3.383-1.234-4.616 0l-7.979 7.979c-.257.257-.425.583-.486.942l-.438 2.589c-.093.555.09 1.125.488 1.522.329.329.774.509 1.231.509.097 0 .193-.008.289-.024l2.588-.437c.359-.061.685-.229.942-.486l7.979-7.979c1.273-1.272 1.273-3.342.002-4.615zm-9.222 11.306-2.521.503.422-2.557 5.719-5.719 2.071 2.071zm7.948-7.964-.986.988-2.07-2.07.987-.987c.276-.276.644-.429 1.034-.429.392 0 .759.152 1.035.429.571.571.571 1.498 0 2.069z"></path></g></svg>`}
  />
);

const CheckIcon = () => (
  <img
    src={`data:image/svg+xml;utf8,<svg fill="none" height="512" viewBox="0 0 24 24" width="512" xmlns="http://www.w3.org/2000/svg" id="fi_2732655"><path clip-rule="evenodd" d="m20.6136 5.64877c.4199.36742.458 1.00751.0845 1.42204l-10.5139 11.66979c-.37544.4167-1.02006.4432-1.42843.0588l-6.08403-5.7276c-.37942-.3572-.41574-.9524-.09021-1.3593.3592-.449 1.02811-.5108 1.4556-.1263l4.72039 4.2459c.41022.369 1.04179.336 1.41138-.0737l9.0435-10.02691c.3659-.40576.99-.44254 1.4012-.08272z" fill="rgb(0,0,0)" fill-rule="evenodd"></path></svg>`}
  />
);


const mockData: ICheck[] = [
  { id: 1,  orderId: "ORD-2024-0001", caseId: "C-2024-0001", joint: "Yes", applicant: "James Chen",    applicantId: "A123456789", state: "Under Review" },
  { id: 2,  orderId: "ORD-2024-0002", caseId: "C-2024-0002", joint: "No",  applicant: "Emily Wang",    applicantId: "B234567890", state: "Approved" },
  { id: 3,  orderId: "ORD-2024-0003", caseId: "C-2024-0003", joint: "Yes", applicant: "Michael Lin",   applicantId: "C345678901", state: "Under Review" },
  { id: 4,  orderId: "ORD-2024-0004", caseId: "C-2024-0004", joint: "No",  applicant: "Sarah Liu",     applicantId: "D456789012", state: "Approved" },
  { id: 5,  orderId: "ORD-2024-0005", caseId: "C-2024-0005", joint: "Yes", applicant: "David Chang",   applicantId: "E567890123", state: "Rejected" },
  { id: 6,  orderId: "ORD-2024-0006", caseId: "C-2024-0006", joint: "No",  applicant: "Amy Huang",     applicantId: "F678901234", state: "Under Review" },
  { id: 7,  orderId: "ORD-2024-0007", caseId: "C-2024-0007", joint: "Yes", applicant: "Kevin Wu",      applicantId: "G789012345", state: "Approved" },
  { id: 8,  orderId: "ORD-2024-0008", caseId: "C-2024-0008", joint: "No",  applicant: "Jessica Tsai",  applicantId: "H890123456", state: "Under Review" },
  { id: 9,  orderId: "ORD-2024-0009", caseId: "C-2024-0009", joint: "Yes", applicant: "Brian Lee",     applicantId: "I901234567", state: "Approved" },
  { id: 10, orderId: "ORD-2024-0010", caseId: "C-2024-0010", joint: "No",  applicant: "Nancy Ho",      applicantId: "J012345678", state: "Under Review" },
  { id: 11, orderId: "ORD-2024-0011", caseId: "C-2024-0011", joint: "Yes", applicant: "Peter Cheng",   applicantId: "K123456780", state: "Rejected" },
  { id: 12, orderId: "ORD-2024-0012", caseId: "C-2024-0012", joint: "No",  applicant: "Linda Yang",    applicantId: "L234567891", state: "Approved" },
  { id: 13, orderId: "ORD-2024-0013", caseId: "C-2024-0013", joint: "Yes", applicant: "Tom Hsu",       applicantId: "M345678902", state: "Under Review" },
  { id: 14, orderId: "ORD-2024-0014", caseId: "C-2024-0014", joint: "No",  applicant: "Grace Liao",    applicantId: "N456789013", state: "Approved" },
  { id: 15, orderId: "ORD-2024-0015", caseId: "C-2024-0015", joint: "Yes", applicant: "Steven Kuo",    applicantId: "O567890124", state: "Under Review" },
];

export const CheckList = () => {
  const { tableProps, searchFormProps } = useTable<ICheck>({
    resource: "posts", // Temporary API selection
    syncWithLocation: true,
  });

  const { edit } = useNavigation();
  return (
    <List
    >
      <Form
        {...searchFormProps}
        layout="inline"
        className="admin-section filter"
        style={{ marginBottom: "16px" }}
      >
        <div className="filter-head">
          <label>Search</label>
          <Button htmlType="submit">Clear</Button>
        </div>
        <div className="filter-content">
          <div className="row">
            <div className="col-md-3">
              <Form.Item name="caseId" className="filter-input">
                <Input placeholder="Order No." />
              </Form.Item>
            </div>
            <div className="col-md-3">
              <Form.Item name="caseId" className="filter-input">
                <Input placeholder="Case No." />
              </Form.Item>
            </div>
            <div className="col-md-3">
              <Form.Item name="applicantId" className="filter-input">
                <Input placeholder="Applicant ID" />
              </Form.Item>
            </div>
            <div className="col-md-3 pe-0">
              <Form.Item name="applicant" className="filter-input">
                <Input placeholder="Applicant Name" />
              </Form.Item>
            </div>
            <div className="col-12">
              <Form.Item>
                <Button type="primary" htmlType="submit" className="btn-submit">
                  Search
                </Button>
              </Form.Item>
            </div>
          </div>
        </div>
      </Form>
      <Table dataSource={mockData} rowKey="id" scroll={{ x: "max-content" }} className="admin-section">
        <Table.Column dataIndex="id" title="No." />
        <Table.Column dataIndex="orderId" title="Order No." />
        <Table.Column dataIndex="caseId" title="Case No." />
        <Table.Column dataIndex="joint" title="Joint Credit Check" />
        <Table.Column dataIndex="applicant" title="Applicant" />
        <Table.Column dataIndex="applicantId" title="Applicant ID" />
        <Table.Column
          title={"Status"}
          render={() => (
            <Space>
              <Form.Item name={"state"}>
                <Select
                  placeholder="Please select"
                  options={[
                    { value: "state-1", label: "Draft" },
                    { value: "state-2", label: "Under Review" },
                    { value: "state-3", label: "Pending Supplement" },
                    { value: "state-4", label: "Supplemental Guarantee" },
                  ]}
                />
              </Form.Item>
            </Space>
          )}
        />
        <Table.Column
          title={"Application Data"}
          dataIndex="actions"
          render={(_, record: BaseRecord) => (
            <Space className="btn-icon">
              <ShowButton
                hideText
                size="small"
                recordItemId={record.id}
                icon={<AccountIcon />}
              />
            </Space>
          )}
        />
        <Table.Column
          title={"Loan Review Form"}
          dataIndex="actions"
          render={(_, record: BaseRecord) => (
            <Space className="btn-icon">
              <EditButton
                hideText
                size="small"
                recordItemId={record.id}
                icon={<FormIcon />}
              />
            </Space>
          )}
        />
        <Table.Column
          title={"Approval Confirmation"}
          dataIndex="actions"
          render={(_, record: BaseRecord) => (
            <Space className="btn-icon">
              <Link to={`/check/check/${record.id}`}>
                <Button size="small" icon={<CheckIcon />} />
              </Link>
            </Space>
          )}
        />
      </Table>
    </List>
  );
};
