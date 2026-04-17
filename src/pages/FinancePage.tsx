import { DollarSign } from "lucide-react";
import { DepartmentPage } from "./DepartmentPage";

const FinancePage = () => (
  <DepartmentPage
    title="Accounting & Finance"
    description="General ledger, accounts payable/receivable, budgeting, and financial reporting"
    icon={DollarSign}
    stats={[
      { label: "Revenue (MTD)", value: "$68,420" },
      { label: "Expenses (MTD)", value: "$32,150" },
      { label: "Accounts Receivable", value: "$145K" },
      { label: "Cash Balance", value: "$892K" },
    ]}
    modules={[
      { title: "General Ledger", description: "Chart of accounts, journal entries, and financial reporting", status: "active" },
      { title: "Accounts Payable", description: "Vendor invoices, payment processing, and expense tracking", status: "active" },
      { title: "Accounts Receivable", description: "Customer invoices, payment tracking, and credit management", status: "active" },
      { title: "Cash & Bank Management", description: "Bank reconciliation and cash flow forecasting", status: "active" },
      { title: "Asset Management", description: "Fixed assets, depreciation, and asset lifecycle", status: "coming-soon" },
      { title: "Budgeting & Forecasting", description: "Department budgets and financial projections", status: "coming-soon" },
    ]}
  />
);

export default FinancePage;
