import {
  DollarSign,
  Users,
  FolderKanban,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { KPICard } from "@/components/KPICard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 42000, expenses: 28000 },
  { month: "Feb", revenue: 48000, expenses: 31000 },
  { month: "Mar", revenue: 55000, expenses: 29000 },
  { month: "Apr", revenue: 51000, expenses: 33000 },
  { month: "May", revenue: 62000, expenses: 35000 },
  { month: "Jun", revenue: 68000, expenses: 32000 },
];

const cashFlowData = [
  { month: "Jan", inflow: 45000, outflow: 32000 },
  { month: "Feb", inflow: 52000, outflow: 38000 },
  { month: "Mar", inflow: 49000, outflow: 35000 },
  { month: "Apr", inflow: 58000, outflow: 40000 },
  { month: "May", inflow: 64000, outflow: 42000 },
  { month: "Jun", inflow: 71000, outflow: 45000 },
];

const departmentData = [
  { name: "Engineering", value: 35, color: "hsl(224, 76%, 32%)" },
  { name: "Sales", value: 25, color: "hsl(174, 60%, 40%)" },
  { name: "Marketing", value: 15, color: "hsl(43, 96%, 56%)" },
  { name: "HR", value: 12, color: "hsl(280, 60%, 50%)" },
  { name: "Finance", value: 13, color: "hsl(0, 72%, 51%)" },
];

const recentActivities = [
  { action: "New employee onboarded", dept: "HR", time: "2 min ago", type: "success" as const },
  { action: "Invoice #4521 paid", dept: "Finance", time: "15 min ago", type: "success" as const },
  { action: "Sprint 24 completed", dept: "Engineering", time: "1 hr ago", type: "info" as const },
  { action: "Lead converted to deal", dept: "Sales", time: "2 hrs ago", type: "success" as const },
  { action: "Campaign launched", dept: "Marketing", time: "3 hrs ago", type: "info" as const },
  { action: "Security audit scheduled", dept: "Security", time: "5 hrs ago", type: "warning" as const },
];

const Dashboard = () => {
  return (
    <div className="space-y-6 max-w-7xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Executive Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Overview of your organization's performance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total Revenue"
          value="$326,500"
          change="+12.5% from last month"
          changeType="positive"
          icon={DollarSign}
          delay={0}
        />
        <KPICard
          title="Employees"
          value="284"
          change="+8 new hires this month"
          changeType="positive"
          icon={Users}
          delay={100}
        />
        <KPICard
          title="Active Projects"
          value="42"
          change="3 completing this week"
          changeType="neutral"
          icon={FolderKanban}
          delay={200}
        />
        <KPICard
          title="Sales Pipeline"
          value="$1.2M"
          change="+18.2% conversion rate"
          changeType="positive"
          icon={TrendingUp}
          delay={300}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-card rounded-xl border p-5 card-shadow animate-fade-in" style={{ animationDelay: "400ms" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-card-foreground">Revenue vs Expenses</h3>
              <p className="text-xs text-muted-foreground">Last 6 months</p>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 89%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(220, 9%, 46%)" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(220, 9%, 46%)" }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid hsl(220, 13%, 89%)",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="revenue" fill="hsl(224, 76%, 32%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="hsl(174, 60%, 40%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="bg-card rounded-xl border p-5 card-shadow animate-fade-in" style={{ animationDelay: "500ms" }}>
          <h3 className="text-sm font-semibold text-card-foreground mb-1">Headcount by Department</h3>
          <p className="text-xs text-muted-foreground mb-4">284 total employees</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 mt-2">
            {departmentData.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-muted-foreground">{d.name}</span>
                </div>
                <span className="font-medium text-card-foreground">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Cash Flow */}
        <div className="lg:col-span-2 bg-card rounded-xl border p-5 card-shadow animate-fade-in" style={{ animationDelay: "600ms" }}>
          <h3 className="text-sm font-semibold text-card-foreground mb-1">Cash Flow</h3>
          <p className="text-xs text-muted-foreground mb-4">Inflow vs Outflow</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cashFlowData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 89%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(220, 9%, 46%)" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(220, 9%, 46%)" }} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
                <Line type="monotone" dataKey="inflow" stroke="hsl(224, 76%, 32%)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="outflow" stroke="hsl(174, 60%, 40%)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card rounded-xl border p-5 card-shadow animate-fade-in" style={{ animationDelay: "700ms" }}>
          <h3 className="text-sm font-semibold text-card-foreground mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivities.map((activity, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className={`h-2 w-2 rounded-full mt-1.5 shrink-0 ${
                    activity.type === "success"
                      ? "bg-success"
                      : activity.type === "warning"
                      ? "bg-warning"
                      : "bg-info"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-card-foreground truncate">{activity.action}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {activity.dept} · {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
