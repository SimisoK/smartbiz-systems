import {
  Globe,
  Database,
  Workflow,
  Bot,
  BarChart3,
} from "lucide-react";

const items = [
  {
    icon: Globe,
    title: "Modern Website",
    description: "Fast, responsive and built to convert visitors into customers.",
  },
  {
    icon: Database,
    title: "Business System",
    description: "Manage customers, sales and operations from one place.",
  },
  {
    icon: Workflow,
    title: "Automation",
    description: "Connect your processes and eliminate repetitive work.",
  },
  {
    icon: Bot,
    title: "AI Assistant",
    description: "Use AI to improve customer service and internal productivity.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Track performance and make data-driven decisions.",
  },
];

export function BusinessCanvas() {
  return (
    <div className="relative mx-auto max-w-md">
      <div className="rounded-3xl border bg-white p-6 shadow-xl">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <div key={item.title}>
              <div className="flex items-start gap-4 py-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                  <Icon className="h-6 w-6" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>

              {index !== items.length - 1 && (
                <div className="ml-6 h-8 w-px bg-slate-200" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}