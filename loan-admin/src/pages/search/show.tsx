import { Show, DateField, useTable, TextField } from "@refinedev/antd";
import { useShow } from "@refinedev/core";
import { Typography } from "antd";
import { Table } from "antd";

const { Title } = Typography;

// Define data types
interface SearchDetail {
  period: number; // Term
  dueDate: string; // Due Date
  amountDue: number; // Amount Due
  repaymentDate: string; // Repayment Date
  repayment: number; // Repayment Amount
  isFine: string; // Is Fined
  collectionFee: number; // Pending Collection Fee
  fine: number; // Pending Fine
  interest: number; // Unpaid Principal & Interest
}

export const SearchShow = () => {
  const { result: record, query } = useShow({});
  const { isLoading } = query;
  const { tableProps, searchFormProps } = useTable<SearchDetail>({
    syncWithLocation: true,
  });

  return (
    <Show
      isLoading={isLoading}
      title="Loan No. 12345 Repayment Record"
      headerButtons={() => null}
      breadcrumb={false}
    >
      <Table {...tableProps} rowKey="id">
        <Table.Column dataIndex="period" title="Term" />
        <Table.Column dataIndex="dueDate" title="Due Date" />
        <Table.Column dataIndex="amountDue" title="Amount Due" />
        <Table.Column
          dataIndex="repaymentDate"
          title="Repayment Date"
          render={(value) => <DateField value={value} format="DD/MM/YYYY" />}
        />
        <Table.Column dataIndex="repayment" title="Repayment Amount" />
        <Table.Column dataIndex="isFine" title="Is Fined" />
        <Table.Column dataIndex="collectionFee" title="Pending Collection Fee" />
        <Table.Column dataIndex="fine" title="Pending Fine" />
        <Table.Column dataIndex="interest" title="Unpaid Principal & Interest" />
      </Table>
    </Show>
  );
};
