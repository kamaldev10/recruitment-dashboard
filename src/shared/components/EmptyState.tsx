import type { LucideIcon } from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface Props {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: Props) {
  return (
    <div className={cn("py-16 text-center", className)}>
      <Icon className="w-12 h-12 mx-auto mb-3 opacity-30 text-muted-foreground" />
      <p className="font-medium text-foreground">{title}</p>
      <p className="text-sm text-muted-foreground mt-1">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
