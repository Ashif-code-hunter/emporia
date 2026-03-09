import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <div
      {...props}
      className={cn(
        "bg-white rounded-[10px] border border-slate-200 p-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
