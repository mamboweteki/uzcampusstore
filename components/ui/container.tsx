import * as React from "react";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={["container-width", className].filter(Boolean).join(" ")}>
      {children}
    </div>
  );
}
