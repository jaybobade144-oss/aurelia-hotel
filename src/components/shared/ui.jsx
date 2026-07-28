import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";


export function LoadingSpinner({ className, size = "default" }) {
  const sizes = { sm: "h-4 w-4", default: "h-6 w-6", lg: "h-10 w-10" };
  return (
    <div className={cn("flex items-center justify-center p-8", className)}>
      <Loader2 className={cn("animate-spin text-primary", sizes[size])} />
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {Icon && (
        <div className="mb-4 rounded-2xl bg-muted p-4">
          <Icon className="h-8 w-8 text-muted-foreground" />
        </div>
      )}
      <h3 className="text-lg font-semibold mb-1">{title}</h3>
      {description && <p className="text-sm text-muted-foreground mb-4 max-w-xs">{description}</p>}
      {action}
    </div>
  );
}

export function PageHeader({ title, description, actions, breadcrumb }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between mb-6">
      <div>
        {breadcrumb && <p className="text-xs text-muted-foreground mb-1">{breadcrumb}</p>}
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        {description && <p className="text-sm text-muted-foreground mt-0.5">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2 mt-3 sm:mt-0">{actions}</div>}
    </div>
  );
}

export function StatCard({ title, value, description, icon: Icon, trend, color = "primary" }) {
  const colorMap = {
    primary: "bg-primary/10 text-primary",
    success: "bg-emerald-500/10 text-emerald-600",
    warning: "bg-yellow-500/10 text-yellow-600",
    danger: "bg-red-500/10 text-red-600",
    blue: "bg-blue-500/10 text-blue-600",
  };
  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm card-hover">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        {Icon && (
          <div className={cn("rounded-lg p-2", colorMap[color])}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <div className="text-2xl font-bold mb-1">{value}</div>
      {description && <p className="text-xs text-muted-foreground">{description}</p>}
      {trend !== undefined && (
        <p className={cn("text-xs mt-1 font-medium", trend >= 0 ? "text-emerald-600" : "text-red-500")}>
          {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)}% from last month
        </p>
      )}
    </div>
  );
}



