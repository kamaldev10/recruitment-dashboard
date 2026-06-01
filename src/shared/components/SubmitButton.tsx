import { Button } from "@/shared/components/ui/button";
import { Loader2 } from "lucide-react";
import { cn } from "@/shared/lib/utils";

interface Props extends React.ComponentProps<typeof Button> {
  loading: boolean;
}

export function SubmitButton({
  loading,
  children,
  className,
  disabled,
  ...props
}: Props) {
  return (
    <Button
      type="submit"
      disabled={loading || disabled}
      className={cn(className)}
      {...props}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : children}
    </Button>
  );
}
