import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { PageContainer } from "@/components/page-container";
import type { BreadcrumbItem } from "@/lib/seo";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  getHighlightIcon,
  siteIcons,
} from "@/src/components/ui/site-icons";

type Action = {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  highlights?: string[];
  actions?: Action[];
  panelEyebrow?: string;
  panelTitle?: string;
  panelDescription?: string;
  panelImageSrc?: string;
  panelImageAlt?: string;
  breadcrumbs?: BreadcrumbItem[];
};

export function PageHero({
  eyebrow,
  title,
  description,
  highlights = [],
  actions = [],
  panelEyebrow = "Institutional profile",
  panelTitle = "Official TAAG page architecture",
  panelDescription,
  panelImageSrc = "/brand/taag-logo.webp",
  panelImageAlt = "TAAG emblem displayed in the page overview panel",
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative section-space overflow-hidden border-b border-brand-blue/8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-0 h-[32rem] w-[32rem] rounded-full bg-brand-soft-blue/40 blur-[120px]" />
        <div className="absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-brand-soft/60 blur-[80px]" />
      </div>

      <PageContainer>
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12">
          <div className="relative space-y-8">
            {breadcrumbs ? (
              <Breadcrumbs items={breadcrumbs} className="pb-1" />
            ) : null}

            <div className="flex items-center gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full border border-brand-green/20 bg-brand-soft">
                <span aria-hidden="true" className="block h-2 w-2 rounded-full bg-brand-green" />
              </div>
              <p className="text-[0.7rem] font-bold tracking-[0.22em] text-brand-green uppercase">{eyebrow}</p>
            </div>

            <div className="space-y-5">
              <h1 className="text-balance font-display text-[2.6rem] font-bold leading-[1.04] tracking-[-0.025em] text-brand-blue-deep sm:text-[3.25rem] lg:text-[3.6rem]">
                {title}
              </h1>
              <p className="max-w-xl text-[1.06rem] leading-[1.9] text-slate-600 sm:text-[1.14rem]">
                {description}
              </p>
            </div>

            {actions.length > 0 ? (
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                {actions.map((action) => (
                  <Link
                    key={action.href}
                    href={action.href}
                    className={cn(
                      "inline-flex items-center gap-2",
                      action.variant === "secondary"
                        ? "btn-secondary"
                        : "btn-primary",
                    )}
                  >
                    {action.label}
                    {action.variant !== "secondary" ? <ArrowRightIcon /> : null}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="relative overflow-hidden rounded-[2.25rem] border border-brand-blue/10 bg-white p-7 shadow-[0_40px_100px_-60px_rgba(7,44,84,0.35)] sm:p-9 lg:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-brand-soft-blue/60 blur-[60px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-8 left-4 h-32 w-32 rounded-full bg-brand-soft/80 blur-[40px]" />

            <div className="relative">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <p className="text-[0.68rem] font-bold tracking-[0.24em] text-brand-blue uppercase">
                    {panelEyebrow}
                  </p>
                  <h2 className="mt-3 font-display text-[1.55rem] font-bold leading-[1.12] tracking-[-0.02em] text-brand-blue-deep">
                    {panelTitle}
                  </h2>
                </div>
                <div className="shrink-0 overflow-hidden rounded-2xl border border-brand-green/15 bg-gradient-to-br from-brand-soft to-white p-3 shadow-sm">
                  <Image
                    src={panelImageSrc}
                    alt={panelImageAlt}
                    width={72}
                    height={72}
                    sizes="72px"
                  />
                </div>
              </div>

              {panelDescription ? (
                <p className="mt-5 text-[0.96rem] leading-[1.82] text-slate-600">
                  {panelDescription}
                </p>
              ) : null}

              {highlights.length > 0 ? (
                <ul className="mt-7 space-y-2" role="list">
                  {highlights.map((highlight) => (
                    <HighlightItem key={highlight} highlight={highlight} />
                  ))}
                </ul>
              ) : null}
            </div>
          </aside>
        </div>
      </PageContainer>
    </section>
  );
}

function HighlightItem({ highlight }: { highlight: string }) {
  const HighlightIcon = siteIcons[getHighlightIcon(highlight)];
  return (
    <li className="flex items-start gap-3 rounded-2xl border border-brand-blue/8 bg-gradient-to-br from-slate-50 to-white px-4 py-3.5">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft">
        <HighlightIcon className="h-3 w-3 text-brand-green" />
      </span>
      <span className="text-[0.93rem] leading-[1.72] text-slate-700">{highlight}</span>
    </li>
  );
}
