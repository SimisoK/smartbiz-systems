interface MetricCardProps {
  value: string;
  label: string;
}

export function MetricCard({
  value,
  label,
}: MetricCardProps) {
  return (
    <div className="rounded-2xl border bg-white px-5 py-4 shadow-lg">
      <div className="text-2xl font-bold text-blue-600">
        {value}
      </div>

      <div className="text-sm text-muted-foreground">
        {label}
      </div>
    </div>
  );
}