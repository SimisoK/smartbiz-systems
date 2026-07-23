import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-3"
      aria-label="SmartBiz Systems Home"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white font-bold">
        SB
      </div>

      <div>
        <h2 className="font-semibold text-lg leading-none">
          SmartBiz
        </h2>

        <p className="text-xs text-muted-foreground">
          Systems
        </p>
      </div>
    </Link>
  );
}