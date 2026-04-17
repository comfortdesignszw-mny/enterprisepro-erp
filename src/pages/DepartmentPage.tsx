import { LucideIcon } from "lucide-react";

interface ModuleItem {
  title: string;
  description: string;
  status: "active" | "coming-soon";
}

interface DepartmentPageProps {
  title: string;
  description: string;
  icon: LucideIcon;
  modules: ModuleItem[];
  stats: { label: string; value: string }[];
}

export function DepartmentPage({ title, description, icon: Icon, modules, stats }: DepartmentPageProps) {
  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-xl erp-gradient flex items-center justify-center">
          <Icon className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="bg-card rounded-xl border p-4 card-shadow animate-fade-in"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
            <p className="text-xl font-bold text-card-foreground mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Modules Grid */}
      <div>
        <h2 className="text-sm font-semibold text-foreground mb-3">Available Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((mod, i) => (
            <div
              key={mod.title}
              className="bg-card rounded-xl border p-5 card-shadow hover:card-shadow-hover transition-all cursor-pointer group animate-fade-in"
              style={{ animationDelay: `${(i + 4) * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-card-foreground group-hover:text-primary transition-colors">
                  {mod.title}
                </h3>
                {mod.status === "coming-soon" && (
                  <span className="text-[10px] font-medium bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                    Soon
                  </span>
                )}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{mod.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
