import Image from "next/image";
import Link from "next/link";
import { PageContainer } from "@/components/page-container";
import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@/src/components/ui/site-icons";

type Action = {
  href: string;
  label: string;
  variant?: "primary" | "secondary" | "quiet";
};

type CTASectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions: Action[];
  tone?: "dark" | "soft";
  className?: string;
};

export function CTASection({
  eyebrow,
  title,
  description,
  actions,
  tone = "dark",
  className,
}: CTASectionProps) {
  return (
    <section className={cn("section-space", className)}>
      <PageContainer>
        <div
          className={cn(
            "relative overflow-hidden rounded-[2rem] px-6 py-9 sm:px-10 sm:py-12 lg:px-12 lg:py-14",
            tone === "dark"
              ? "bg-slate-950 text-white"
              : "border border-brand-blue/10 bg-brand-soft/50",
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              className={cn(
                "absolute -right-20 -top-20 h-72 w-72 rounded-full blur-3xl",
                tone === "dark" ? "bg-brand-green/12" : "bg-brand-green/10",
              )}
            />
            <div
              className={cn(
                "absolute -bottom-16 -left-10 h-48 w-48 rounded-full blur-2xl",
                tone === "dark"
                  ? "bg-brand-blue/14"
                  : "bg-brand-soft-blue/60",
              )}
            />
            <div
              className={cn(
                "absolute right-0 top-0 h-full w-px rotate-[14deg] origin-top-right translate-x-32",
                tone === "dark"
                  ? "bg-gradient-to-b from-white/6 via-white/2 to-transparent"
                  : "bg-gradient-to-b from-brand-blue/8 via-brand-blue/2 to-transparent",
              )}
            />
          </div>

          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-block h-1.5 w-1.5 rounded-full",
                    tone === "dark" ? "bg-emerald-400" : "bg-brand-green",
                  )}
                />
                <p
                  className={cn(
                    "text-[0.72rem] font-semibold tracking-[0.18em] uppercase",
                    tone === "dark" ? "text-emerald-400" : "text-brand-green",
                  )}
                >
                  {eyebrow}
                </p>
              </div>

              <h2
                className={cn(
                  "mt-5 text-balance font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl",
                  tone === "dark" ? "text-white" : "text-brand-blue-deep",
                )}
              >
                {title}
              </h2>

              <p
                className={cn(
                  "mt-5 max-w-2xl text-[1.02rem] leading-[1.85]",
                  tone === "dark" ? "text-slate-300" : "text-slate-700",
                )}
              >
                {description}
              </p>
            </div>

            <div className="flex flex-col items-start gap-6 lg:items-end">
              <div
                className={cn(
                  "rounded-2xl p-4",
                  tone === "dark"
                    ? "border border-white/8 bg-white/5"
                    : "border border-brand-blue/10 bg-white/80 shadow-sm",
                )}
              >
                <Image
                  src={
                    tone === "dark"
                      ? "/brand/taag-logo-light.webp"
                      : "/brand/taag-logo.webp"
                  }
                  alt="TAAG emblem reinforcing the section call to action"
                  width={80}
                  height={80}
                  sizes="80px"
                />
              </div>

              <div className="flex flex-wrap gap-3 lg:justify-end">
                {actions.map((action) => (
                  <Link
                    key={action.href}
                    href={action.href}
                    className={cn(
                      "inline-flex items-center gap-2",
                      action.variant === "secondary"
                        ? "btn-secondary"
                        : action.variant === "quiet"
                          ? "btn-quiet"
                          : "btn-primary",
                    )}
                  >
                    {action.label}
                    {action.variant !== "quiet" ? <ArrowRightIcon /> : null}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
