import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  siteIcons,
  type SiteIconKey,
  getMembershipRouteIcon,
  getServiceRouteIcon,
} from "@/src/components/ui/site-icons";

type ServiceCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  tone?: "green" | "blue" | "neutral";
  icon?: SiteIconKey;
  ctaLabel?: string;
};

export function ServiceCard({
  eyebrow,
  title,
  description,
  href,
  tone = "neutral",
  icon,
  ctaLabel = "Review route",
}: ServiceCardProps) {
  const Icon = siteIcons[
    icon ??
      (eyebrow.toLowerCase().includes("membership")
        ? getMembershipRouteIcon(title, href)
        : getServiceRouteIcon(title, href))
  ];

  return (
    <Link
      href={href}
      className={cn(
        "reveal",
        "group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-7",
        tone === "green"
          ? "border-brand-green/14 bg-brand-soft/60 hover:border-brand-green/25"
          : tone === "blue"
            ? "border-brand-blue/14 bg-brand-soft-blue/65 hover:border-brand-blue/25"
            : "border-brand-blue/8 bg-white/92 shadow-sm hover:border-brand-green/18",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full blur-2xl opacity-50 transition-opacity duration-200 group-hover:opacity-80",
          tone === "green"
            ? "bg-brand-green/20"
            : tone === "blue"
              ? "bg-brand-blue/14"
              : "bg-brand-soft-blue/80",
        )}
      />

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green"
            />
            <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-brand-green uppercase">
              {eyebrow}
            </p>
          </div>
          <div
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border",
              tone === "green"
                ? "border-brand-green/16 bg-white/80 text-brand-green"
                : tone === "blue"
                  ? "border-brand-blue/14 bg-white/80 text-brand-blue"
                  : "border-brand-blue/10 bg-brand-soft-blue/40 text-brand-blue",
            )}
          >
            <Icon />
          </div>
        </div>

        <h3 className="mt-5 font-display text-[1.68rem] font-bold leading-[1.12] tracking-[-0.02em] text-brand-blue-deep">
          {title}
        </h3>

        <p className="mt-3 flex-1 text-[0.95rem] leading-[1.78] text-slate-700">
          {description}
        </p>

        <div className="mt-6 flex items-center gap-2 text-[0.92rem] font-semibold text-brand-blue-deep">
          {ctaLabel}
          <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
