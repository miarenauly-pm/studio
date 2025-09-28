import { Wifi, Battery } from "lucide-react";

export function StatusBar() {
  return (
    <div className="bg-primary text-primary-foreground h-6 flex justify-between items-center px-3 text-xs font-sans">
      <span>9:41</span>
      <div className="flex items-center gap-1">
        <Wifi size={14} />
        <Battery size={14} />
        <span>100%</span>
      </div>
    </div>
  );
}
