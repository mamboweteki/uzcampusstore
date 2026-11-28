import * as React from "react";

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  titleClassName?: string;
  center?: boolean;
}

export function SectionHeading({
  children,
  title,
  subtitle,
  titleClassName,
  center = false,
  className,
}: SectionHeadingProps) {
  return (
    <section
      className={[
        "mb-12 sm:mb-16",
        center ? "text-center" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="mx-auto max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-royal-600">
          {children}
        </p>
        <h2
          className={[
            "mt-2 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl",
            titleClassName,
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {title}
        </h2>
        {subtitle && (
          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
