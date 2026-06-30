import * as React from "react";
import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "peer min-h-36 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 pb-4 pt-6 text-sm text-foreground outline-none transition-colors placeholder:text-transparent focus:border-accent-purple/60 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
