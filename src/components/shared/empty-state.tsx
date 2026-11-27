import React from "react";
import { Button } from "@/components/ui/button";

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon?: React.ElementType;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[var(--radius-card)] border border-dashed border-[var(--color-line)] p-12 text-center bg-[var(--color-surface)]/50">
      {Icon && (
        <div className="rounded-[var(--radius-pill)] bg-[var(--color-sand)]/50 p-3 mb-4 text-[var(--color-muted)]">
          <Icon className="h-6 w-6" />
        </div>
      )}
      <h3 className="font-serif text-lg font-medium text-[var(--color-ink)] mb-1">
        {title}
      </h3>
      <p className="text-sm text-[var(--color-muted)] max-w-md mb-6">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
