import { Wrench } from "lucide-react";
import { DepartmentPage } from "./DepartmentPage";

const EngineeringPage = () => (
  <DepartmentPage
    title="Engineering"
    description="Product lifecycle, bill of materials, manufacturing, and quality management"
    icon={Wrench}
    stats={[
      { label: "Active Products", value: "18" },
      { label: "Work Orders", value: "34" },
      { label: "QA Pass Rate", value: "98.2%" },
      { label: "BOMs", value: "156" },
    ]}
    modules={[
      { title: "Product Lifecycle (PLM)", description: "Product design management, engineering drawings, and version control", status: "active" },
      { title: "Bill of Materials", description: "Raw materials, component hierarchy, and cost rollup", status: "active" },
      { title: "Manufacturing Planning", description: "Work orders, production schedules, and capacity planning", status: "active" },
      { title: "Quality Management", description: "QA inspections, defect tracking, and compliance", status: "coming-soon" },
    ]}
  />
);

export default EngineeringPage;
