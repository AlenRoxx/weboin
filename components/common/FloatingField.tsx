"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FloatingFieldProps {
  id: string;
  name: string;
  label: string;
  type?: string;
  as?: "input" | "textarea";
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  required?: boolean;
}

export function FloatingField({
  id,
  name,
  label,
  type = "text",
  as = "input",
  value,
  onChange,
  onBlur,
  error,
  required,
}: FloatingFieldProps) {
  const Component = as === "textarea" ? Textarea : Input;
  const labelFloatClass =
    "peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-accent-purple peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:text-xs";

  return (
    <div className="flex flex-col gap-1.5">
      <div className="relative">
        <Component
          id={id}
          name={name}
          type={as === "input" ? type : undefined}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder=" "
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(error && "border-red-400/60 focus:border-red-400/80")}
        />
        <Label
          htmlFor={id}
          className={cn(
            "pointer-events-none absolute left-4 top-4 text-muted transition-all duration-200",
            labelFloatClass,
          )}
        >
          {label}
          {required ? <span className="text-accent-cyan"> *</span> : null}
        </Label>
      </div>
      <AnimatePresence>
        {error ? (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="flex items-center gap-1.5 text-xs text-red-400"
          >
            <AlertCircle className="h-3.5 w-3.5" />
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
