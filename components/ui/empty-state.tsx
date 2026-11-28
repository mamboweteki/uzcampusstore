"use client";

import * as React from "react";

interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  ({ className, icon, title, description, action, ...props }, ref) => (
    <div
      ref={ref}
      className={[
        "rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 sm:p-16 text-center",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {icon && (
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-royal-50 text-royal-600 mb-6">
          {icon}
        </div>
      )}
      <h3 className="font-display text-xl font-bold text-navy-900 mb-3">
        {title}
      </h3>
      {description && (
        <p className="mb-8 text-sm text-slate-600 max-w-md mx-auto">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  ),
);
EmptyState.displayName = "EmptyState";

export { EmptyState };
