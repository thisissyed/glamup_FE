import React from "react";
import { cn } from "@/lib/utils";

export function FormField({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("space-y-1.5 w-full", className)}>{children}</div>;
}

export function FormLabel({
  children,
  required,
  htmlFor,
  className,
}: {
  children: React.ReactNode;
  required?: boolean;
  htmlFor?: string;
  className?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "block text-xs font-semibold uppercase tracking-wider text-[var(--color-ink)]",
        className
      )}
    >
      {children}
      {required && <span className="text-[var(--color-danger)] ml-1">*</span>}
    </label>
  );
}

export function FormMessage({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  if (!children) return null;
  return (
    <p className={cn("text-xs font-medium text-[var(--color-danger)] mt-1", className)}>
      {children}
    </p>
  );
}

export function FormDescription({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-xs text-[var(--color-muted)]", className)}>
      {children}
    </p>
  );
}
