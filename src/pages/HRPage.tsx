import { Users } from "lucide-react";
import { DepartmentPage } from "./DepartmentPage";

const HRPage = () => (
  <DepartmentPage
    title="Human Resources"
    description="Manage employees, recruitment, payroll, and workforce operations"
    icon={Users}
    stats={[
      { label: "Total Employees", value: "284" },
      { label: "Open Positions", value: "12" },
      { label: "Avg. Tenure", value: "3.2 yrs" },
      { label: "Attendance Rate", value: "96.4%" },
    ]}
    modules={[
      { title: "Employee Management", description: "Profiles, contracts, employment history, and skills database", status: "active" },
      { title: "Recruitment", description: "Job postings, AI-powered CV parsing, candidate scoring, and hiring pipeline", status: "active" },
      { title: "Attendance & Workforce", description: "QR check-in/out, shift scheduling, leave management, overtime tracking", status: "active" },
      { title: "Payroll", description: "Salary structures, automated payroll, tax calculations, and payslips", status: "active" },
      { title: "Performance Management", description: "KPI tracking, reviews, goal setting, and promotions", status: "coming-soon" },
      { title: "Training & Development", description: "Training courses, learning portal, and certification tracking", status: "coming-soon" },
    ]}
  />
);

export default HRPage;
