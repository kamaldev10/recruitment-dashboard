import { Badge } from "@/shared/components/ui/badge";
import { isStatusVariant, type StatusVariant } from "@/shared/types";

interface Props {
  status: StatusVariant;
  className?: string;
}

export function StatusBadge({ status, className }: Props) {
  const variant = isStatusVariant(status) ? status : "default";
  return (
    <Badge variant={variant} className={className}>
      {status}
    </Badge>
  );
}
