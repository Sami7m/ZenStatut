import * as React from "react";

import { cn } from "../../lib/utils";

const badgeVariants: Record<string, string> = {
  default:
    "inline-flex items-center rounded-full border border-transparent bg-slate-900/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white",
  outline:
    "inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700",
  success:
    "inline-flex items-center rounded-full border border-transparent bg-brand-green/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-green",
  info:
    "inline-flex items-center rounded-full border border-transparent bg-brand-blue/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-blue"
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: keyof typeof badgeVariants;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants[variant], className)}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";
