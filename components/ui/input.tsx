import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "peer h-14 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 pt-4 text-sm text-foreground outline-none transition-colors placeholder:text-transparent focus:border-accent-purple/60 disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
