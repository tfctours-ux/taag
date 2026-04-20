import Link from "next/link";
import type { NoticeCardItem } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  siteIcons,
  type SiteIconKey,
  getNoticeIcon,
} from "@/src/components/ui/site-icons";

type NoticeCardProps = {
  item: NoticeCardItem;
  tone?: "default" | "soft" | "dark";
  icon?: SiteIconKey;
};

export function NoticeCard({
  item,
  tone = "default",
  icon,
}: NoticeCardProps) {
  const Icon = siteIcons[icon ?? getNoticeIcon(item.label, item.title, item.href)];

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-2xl border p-6 transition-shadow duration-200 hover:shadow-md",
        tone === "dark"
          ? "border-white/8 bg-slate-950"
          : tone === "soft"
            ? "border-brand-green/12 bg-brand-soft/60"
            : "border-brand-blue/10 bg-white shadow-sm",
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-40 blur-2xl",
          tone === "dark" ? "bg-emerald-500/18" : "bg-brand-blue/10",
        )}
      />

      <div className="relative">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border",
              tone === "dark"
                ? "border-white/10 bg-white/6 text-emerald-300"
                : tone === "soft"
                  ? "border-brand-green/14 bg-white/80 text-brand-green"
                  : "border-brand-blue/10 bg-brand-soft-blue/40 text-brand-blue",
            )}
          >
            <Icon className="h-5 w-5" />
          </div>
          <p
            className={cn(
              "text-xs font-semibold tracking-[0.16em] uppercase",
              tone === "dark" ? "text-emerald-300" : "text-brand-green",
            )}
          >
            {item.label}
          </p>
        </div>

        <h3
          className={cn(
            "mt-4 font-display text-2xl font-semibold leading-snug tracking-tight",
            tone === "dark" ? "text-white" : "text-brand-blue-deep",
          )}
        >
          {item.title}
        </h3>
        <p
          className={cn(
            "mt-4 text-sm leading-7",
            tone === "dark" ? "text-slate-300" : "text-slate-700",
          )}
        >
          {item.description}
        </p>
        {item.meta ? (
          <p
            className={cn(
              "mt-5 text-xs font-semibold tracking-[0.12em] uppercase",
              tone === "dark" ? "text-slate-400" : "text-brand-blue",
            )}
          >
            {item.meta}
          </p>
        ) : null}
        {item.href && item.linkLabel ? (
          <Link
            href={item.href}
            className={cn(
              "mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-150",
              tone === "dark"
                ? "bg-white/8 text-emerald-300 hover:bg-white/14"
                : "bg-brand-soft-blue text-brand-blue-deep hover:bg-brand-soft",
            )}
          >
            {item.linkLabel}
            <ArrowRightIcon />
          </Link>
        ) : null}
      </div>
    </article>
  );
}
