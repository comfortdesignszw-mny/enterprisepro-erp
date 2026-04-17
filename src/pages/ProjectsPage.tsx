import { FolderKanban } from "lucide-react";
import { DepartmentPage } from "./DepartmentPage";

const ProjectsPage = () => (
  <DepartmentPage
    title="Project Management"
    description="Plan, execute, and track projects with resource allocation and budget control"
    icon={FolderKanban}
    stats={[
      { label: "Active Projects", value: "42" },
      { label: "On Track", value: "36" },
      { label: "Overdue Tasks", value: "8" },
      { label: "Billable Hours", value: "1,240" },
    ]}
    modules={[
      { title: "Project Planning", description: "Project creation, milestones, and Gantt charts", status: "active" },
      { title: "Task Management", description: "Task assignment, Kanban boards, and priority levels", status: "active" },
      { title: "Resource Allocation", description: "Staff and equipment allocation across projects", status: "active" },
      { title: "Time Tracking", description: "Timesheets and billable hours tracking", status: "active" },
      { title: "Budget & Cost Control", description: "Project budgets and cost tracking", status: "coming-soon" },
      { title: "Project Analytics", description: "ROI tracking and project performance dashboards", status: "coming-soon" },
    ]}
  />
);

export default ProjectsPage;
