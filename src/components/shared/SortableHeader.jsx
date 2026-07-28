import { cn } from "@/lib/utils";
import { ChevronUp, ChevronDown, ChevronsUpDown } from "lucide-react";

export function SortableHeader({ label, sortKey, currentKey, direction, onSort, className }) {
  const isActive = currentKey === sortKey;
  return (
    <button
      className={cn(
        "flex items-center gap-1 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider hover:text-foreground transition-colors",
        className
      )}
      onClick={() => onSort(sortKey)}
    >
      {label}
      {isActive ? (
        direction === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />
      ) : (
        <ChevronsUpDown className="h-3.5 w-3.5 opacity-40" />
      )}
    </button>
  );
}
