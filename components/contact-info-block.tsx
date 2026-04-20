import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  siteIcons,
  type SiteIconKey,
  getContactInfoIcon,
} from "@/src/components/ui/site-icons";

type ContactInfoBlockProps = {
  label: string;
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
  tone?: "default" | "soft" | "dark";
  className?: string;
  icon?: SiteIconKey;
};

export function ContactInfoBlock({
  label,
  title,
  description,
  href,
  linkLabel,
  tone = "default",
  className,
  icon,
}: ContactInfoBlockProps) {
  const Icon = siteIcons[icon ?? getContactInfoIcon(label, title, href)];

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-[1.75rem] p-6 transition-shadow duration-200 hover:shadow-md sm:p-7",
        tone === "dark"
          ? "border border-white/10 bg-slate-950"
          : tone === "soft"
            ? "border border-brand-blue/8 bg-brand-soft/55"
            : "border border-brand-blue/10 bg-white shadow-sm",
        className,
      )}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full blur-[40px] opacity-60",
          tone === "dark" ? "bg-emerald-500/15" : tone === "soft" ? "bg-brand-green/12" : "bg-brand-soft-blue/70",
        )}
      />

      <div className="relative">
        {/* Icon + label row */}
        <div className="flex items-start gap-4">
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border",
              tone === "dark"
                ? "border-white/12 bg-white/8 text-emerald-300"
                : tone === "soft"
                  ? "border-brand-green/14 bg-white/80 text-brand-green"
                  : "border-brand-blue/10 bg-brand-soft-blue/50 text-brand-blue",
            )}
          >
            <Icon />
          </div>

          <div className="min-w-0 flex-1 pt-0.5">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  "inline-block h-1.5 w-1.5 shrink-0 rounded-full",
                  tone === "dark" ? "bg-emerald-400" : "bg-brand-green",
                )}
              />
              <p
                className={cn(
                  "text-[0.66rem] font-bold tracking-[0.22em] uppercase",
                  tone === "dark" ? "text-emerald-300" : "text-brand-green",
                )}
              >
                {label}
              </p>
            </div>

            <h3
              className={cn(
                "mt-3 font-display text-[1.45rem] font-bold leading-[1.12] tracking-[-0.018em]",
                tone === "dark" ? "text-white" : "text-brand-blue-deep",
              )}
            >
              {title}
            </h3>

            <p
              className={cn(
                "mt-2.5 text-[0.93rem] leading-[1.8]",
                tone === "dark" ? "text-slate-300" : "text-slate-600",
              )}
            >
              {description}
            </p>
          </div>
        </div>

        {href && linkLabel ? (
          <Link
            href={href}
            className={cn(
              "mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.8rem] font-bold tracking-[0.03em] transition-colors duration-150",
              tone === "dark"
                ? "border border-white/10 bg-white/7 text-emerald-300 hover:bg-white/14"
                : "border border-brand-blue/10 bg-slate-50 text-brand-blue-deep hover:bg-brand-soft-blue/60",
            )}
          >
            {linkLabel}
            <ArrowRightIcon />
          </Link>
        ) : null}
      </div>
    </article>
  );
}
