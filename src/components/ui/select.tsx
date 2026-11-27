import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
  error?: boolean;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, hasError = false, error = false, ...props }, ref) => {
    const isError = hasError || error;
    return (
      <div className="relative w-full">
        <select
          className={cn(
            "flex h-10 w-full appearance-none rounded-[var(--radius-control)] border bg-[var(--color-surface)] px-3 py-2 pr-8 text-sm text-[var(--color-ink)] transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer",
            isError
              ? "border-[var(--color-danger)] focus-visible:ring-[var(--color-danger)]"
              : "border-[var(--color-line)] focus-visible:ring-[var(--color-rose)] focus-visible:border-[var(--color-rose)]",
            className
          )}
          ref={ref}
          {...props}
        >
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-[var(--color-muted)]" />
      </div>
    );
  }
);
Select.displayName = "Select";

export { Select };
