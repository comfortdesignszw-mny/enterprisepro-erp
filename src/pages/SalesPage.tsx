import { TrendingUp } from "lucide-react";
import { DepartmentPage } from "./DepartmentPage";

const SalesPage = () => (
  <DepartmentPage
    title="Sales"
    description="CRM, sales pipeline, quotations, and order management"
    icon={TrendingUp}
    stats={[
      { label: "Pipeline Value", value: "$1.2M" },
      { label: "Deals Won (MTD)", value: "14" },
      { label: "Conversion Rate", value: "18.2%" },
      { label: "Avg. Deal Size", value: "$28K" },
    ]}
    modules={[
      { title: "CRM", description: "Lead management, opportunity tracking, and customer database", status: "active" },
      { title: "Sales Pipeline", description: "Sales funnel, deal stages, and forecasting", status: "active" },
      { title: "Quotations", description: "Sales quotes, pricing rules, and approvals", status: "active" },
      { title: "Order Management", description: "Sales orders and delivery tracking", status: "active" },
      { title: "Customer Portal", description: "Customer accounts and order history", status: "coming-soon" },
    ]}
  />
);

export default SalesPage;
