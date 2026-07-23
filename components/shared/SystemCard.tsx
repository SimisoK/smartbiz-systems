import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SystemCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  className?: string;
}

export function SystemCard({
  icon: Icon,
  title,
  description,
  className,
}: SystemCardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl",
        className
      )}
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">
        <Icon className="h-7 w-7" />
      </div>

      <h3 className="text-lg font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}