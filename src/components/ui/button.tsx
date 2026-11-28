import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-control)] text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-rose)] disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--color-rose-deep)] text-white hover:bg-[var(--color-ink)] active:bg-[var(--color-ink)] shadow-[var(--shadow-subtle)]",
        glow:
          "btn-premium-gradient text-[var(--color-alabaster)] shadow-[var(--shadow-glow-md)] hover:shadow-[var(--shadow-glow-lg)] active:scale-[0.98] border border-white/20",
        glowGold:
          "relative overflow-hidden bg-[var(--gradient-premium-gold)] text-white shadow-[var(--shadow-glow-gold)] hover:shadow-[var(--shadow-glow-lg)] active:scale-[0.98] border border-white/25",
        secondary:
          "bg-[var(--color-sand)] text-[var(--color-ink)] hover:bg-[#DDD0C2]",
        outline:
          "border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:bg-[var(--color-sand)] hover:border-[var(--color-muted)]",
        ghost:
          "text-[var(--color-ink)] hover:bg-[var(--color-sand)] hover:text-[var(--color-ink)]",
        danger:
          "bg-[var(--color-danger)] text-white hover:bg-[#8B3535] active:bg-[#732B2B]",
        link: "text-[var(--color-rose-deep)] underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 py-2",
        lg: "h-12 px-6 text-base",
        pill: "h-11 px-7 rounded-full text-xs uppercase tracking-[0.2em] font-medium",
        pillLg: "h-13 px-8 rounded-full text-xs uppercase tracking-[0.22em] font-medium",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  isLoading?: boolean;
  withShimmer?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, isLoading = false, withShimmer = false, children, disabled, ...props }, ref) => {
    return (
      <button
        className={cn(
          buttonVariants({ variant, size, className }),
          withShimmer && "relative overflow-hidden"
        )}
        ref={ref}
        disabled={disabled || isLoading}
        {...props}
      >
        {withShimmer && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer-sweep bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
        )}
        {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export function GlowingCTAButton({
  children,
  className,
  onClick,
  type = "button",
  disabled,
  size = "md",
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClasses = {
    sm: "px-5 py-2.5 text-[11px]",
    md: "px-7 py-3 text-xs",
    lg: "px-9 py-4 text-xs sm:text-sm",
  }[size];

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2.5 rounded-full",
        "btn-premium-gradient animate-glow-pulse text-[var(--color-alabaster)] font-sans font-medium uppercase tracking-[0.2em]",
        "border border-white/20 shadow-[var(--shadow-glow-md)] hover:shadow-[var(--shadow-glow-lg)]",
        "transition-all duration-300 hover:scale-[1.02] active:scale-[0.97] cursor-pointer disabled:pointer-events-none disabled:opacity-50 select-none",
        sizeClasses,
        className
      )}
    >
      {/* Dynamic Specular Shimmer */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer-sweep bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full"
      />
      {children}
    </button>
  );
}

export { Button, buttonVariants };
