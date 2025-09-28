import { cn } from "@/lib/utils";
import { StatusBar } from "./status-bar";

export function PhoneFrame({
  children,
  className,
  showStatusBar = true,
}: {
  children: React.ReactNode;
  className?: string;
  showStatusBar?: boolean;
}) {
  return (
    <div className="bg-neutral-900 rounded-[2.5rem] p-2 shadow-2xl shadow-neutral-900/50">
      <div
        className={cn(
          "w-[320px] h-[640px] bg-card rounded-[2rem] overflow-hidden relative flex flex-col",
          className
        )}
      >
        {showStatusBar && <StatusBar />}
        {children}
      </div>
    </div>
  );
}
