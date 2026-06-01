import { cn } from "@/shared/lib/utils";

interface Props {
  name: string;
  size?: "sm" | "md";
  muted?: boolean;
  className?: string;
}

export function AvatarInitials({
  name,
  size = "md",
  muted = false,
  className,
}: Props) {
  const initial = name.charAt(0).toUpperCase();
  const sizeClass = size === "sm" ? "w-7 h-7 text-xs" : "w-8 h-8 text-xs";

  return (
    <div
      className={cn(
        "rounded-full flex items-center justify-center font-semibold flex-shrink-0",
        sizeClass,
        muted
          ? "bg-slate-300 text-white"
          : "bg-gradient-to-br from-blue-400 to-violet-500 text-white",
        className,
      )}
      aria-hidden
    >
      {initial}
    </div>
  );
}
