"use client";

import * as React from "react";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const textareaId = id || React.useId();
    return (
      <div className="space-y-1 w-full">
        {label && (
          <label htmlFor={textareaId} className="block text-sm font-semibold text-navy-900">
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          className={[
            "w-full rounded-xl border px-4 py-3 text-base text-navy-900 placeholder-slate-400 outline-none transition-colors",
            error
              ? "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-100"
              : "border-slate-300 bg-white focus:border-royal-500 focus:ring-2 focus:ring-royal-100",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
        {error && (
          <p className="mt-1 text-xs font-medium text-red-600">{error}</p>
        )}
      </div>
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
