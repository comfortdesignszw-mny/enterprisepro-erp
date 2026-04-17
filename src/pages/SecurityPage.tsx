import { Shield } from "lucide-react";
import { DepartmentPage } from "./DepartmentPage";

const SecurityPage = () => (
  <DepartmentPage
    title="Security"
    description="Access control, visitor management, surveillance, and incident reporting"
    icon={Shield}
    stats={[
      { label: "Check-ins Today", value: "248" },
      { label: "Active Visitors", value: "12" },
      { label: "Incidents (MTD)", value: "3" },
      { label: "Access Points", value: "16" },
    ]}
    modules={[
      { title: "Access Control", description: "QR code, RFID card, and biometric employee access", status: "active" },
      { title: "Visitor Management", description: "Visitor registration and badge printing", status: "active" },
      { title: "Surveillance Integration", description: "CCTV integration and monitoring", status: "coming-soon" },
      { title: "Incident Management", description: "Incident reporting and security logs", status: "coming-soon" },
    ]}
  />
);

export default SecurityPage;
