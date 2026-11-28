"use client";

import * as React from "react";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
}

const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={[
        "animate-shimmer rounded-md bg-slate-200",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  ),
);
Skeleton.displayName = "Skeleton";

interface SkeletonCircleProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  size?: number;
}

const SkeletonCircle = React.forwardRef<HTMLDivElement, SkeletonCircleProps>(
  ({ className, size = 40, ...props }, ref) => (
    <div
      ref={ref}
      className={[
        "animate-shimmer rounded-full bg-slate-200",
        `h-${size} w-${size}`,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  ),
);
SkeletonCircle.displayName = "SkeletonCircle";

interface SkeletonTextProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  lines?: number;
  width?: string | number;
}

const SkeletonText = React.forwardRef<HTMLDivElement, SkeletonTextProps>(
  ({ className, lines = 3, width = "100%", ...props }, ref) => (
    <div
      ref={ref}
      className={[
        "flex flex-col gap-3 w-full",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 animate-shimmer rounded bg-slate-200"
          style={{ width: i === lines - 1 ? "60%" : width }}
        />
      ))}
    </div>
  ),
);
SkeletonText.displayName = "SkeletonText";

export { Skeleton, SkeletonCircle, SkeletonText };
