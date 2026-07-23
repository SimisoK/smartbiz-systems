import { LucideIcon } from "lucide-react";

interface FeatureNodeProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}

export function FeatureNode({
  icon: Icon,
  title,
  subtitle,
}: FeatureNodeProps) {
  return (
    <div className="w-56 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="font-semibold">{title}</h3>

      <p className="mt-2 text-sm text-muted-foreground">
        {subtitle}
      </p>
    </div>
  );
}