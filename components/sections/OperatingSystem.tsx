import {
  Globe,
  Users,
  Workflow,
  Bot,
  BarChart3,
} from "lucide-react";

const systems = [
  {
    icon: Globe,
    title: "Website",
    description: "Professional website deployed",
    status: "Online",
  },
  {
    icon: Users,
    title: "CRM",
    description: "Customer relationships managed",
    status: "Connected",
  },
  {
    icon: Workflow,
    title: "Automation",
    description: "Business workflows running",
    status: "Running",
  },
  {
    icon: Bot,
    title: "AI Assistant",
    description: "Customer support available",
    status: "Active",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Business insights reporting",
    status: "Reporting",
  },
];

export function OperatingSystem() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
      {/* Browser Header */}
      <div className="flex items-center justify-between border-b bg-slate-50 px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-400" />
        </div>

        <p className="text-sm font-medium text-slate-600">
          SmartBiz Operating System
        </p>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          LIVE
        </div>
      </div>

      {/* Modules */}
      <div className="p-4">
        {systems.map((system) => {
          const Icon = system.icon;

          return (
            <div
              key={system.title}
              className="mb-3 rounded-2xl border border-slate-200 p-4 transition-all duration-300 hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="rounded-xl bg-blue-600 p-3 text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      {system.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {system.description}
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                  {system.status}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}