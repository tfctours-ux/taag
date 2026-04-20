import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
  children?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  children,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-5",
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl",
        className,
      )}
    >
      {/* Eyebrow */}
      <div
        className={cn(
          "flex items-center gap-2.5",
          align === "center" && "justify-center",
        )}
      >
        <div className="flex h-5 w-5 items-center justify-center rounded-full border border-brand-green/22 bg-brand-soft">
          <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-green" />
        </div>
        <p className="text-[0.67rem] font-bold tracking-[0.24em] text-brand-green uppercase">{eyebrow}</p>
      </div>

      {/* Heading + description */}
      <div className="space-y-4">
        <h2 className="text-balance font-display text-[2.1rem] font-bold leading-[1.06] tracking-[-0.024em] text-brand-blue-deep sm:text-[2.6rem]">
          {title}
        </h2>
        <p
          className={cn(
            "text-[1.02rem] leading-[1.88] text-slate-600 sm:text-[1.06rem]",
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl",
          )}
        >
          {description}
        </p>
      </div>

      {children}
    </div>
  );
}
