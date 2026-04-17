import { Megaphone } from "lucide-react";
import { DepartmentPage } from "./DepartmentPage";

const MarketingPage = () => (
  <DepartmentPage
    title="Marketing"
    description="Campaigns, lead generation, social media, and marketing automation"
    icon={Megaphone}
    stats={[
      { label: "Active Campaigns", value: "8" },
      { label: "Leads Generated", value: "342" },
      { label: "Email Open Rate", value: "24.5%" },
      { label: "MQL to SQL", value: "32%" },
    ]}
    modules={[
      { title: "Campaigns", description: "Email and SMS campaign management", status: "active" },
      { title: "Lead Generation", description: "Landing pages and marketing funnels", status: "active" },
      { title: "Social Media", description: "Social media scheduling and analytics", status: "coming-soon" },
      { title: "Marketing Automation", description: "Drip campaigns and lead nurturing workflows", status: "coming-soon" },
    ]}
  />
);

export default MarketingPage;
