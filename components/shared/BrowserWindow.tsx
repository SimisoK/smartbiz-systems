interface BrowserWindowProps {
  children: React.ReactNode;
}

export function BrowserWindow({
  children,
}: BrowserWindowProps) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-2xl">
      <div className="flex items-center gap-2 border-b bg-slate-50 px-5 py-4">
        <div className="h-3 w-3 rounded-full bg-red-400" />
        <div className="h-3 w-3 rounded-full bg-yellow-400" />
        <div className="h-3 w-3 rounded-full bg-green-400" />

        <div className="ml-6 rounded-full bg-white px-4 py-1 text-xs text-slate-500 shadow-sm">
          smartbizsystems.com
        </div>
      </div>

      <div className="p-8">
        {children}
      </div>
    </div>
  );
}