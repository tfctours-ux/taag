import type { ElectionDateItem } from "@/lib/site-content";

type ElectionDatesBlockProps = {
  items: ElectionDateItem[];
};

export function ElectionDatesBlock({ items }: ElectionDatesBlockProps) {
  return (
    <article className="surface-card-blue overflow-hidden p-7 sm:p-8">
      <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
        Important dates
      </p>
      <h2 className="mt-4 font-display text-4xl leading-none font-semibold text-brand-blue-deep">
        Election schedule and key dates
      </h2>
      <p className="mt-4 max-w-3xl text-base leading-8 text-slate-700">
        This section will carry the official election schedule once it is
        announced. Until then, each date remains marked as pending so the page
        stays accurate and neutral.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.label}
            className="rounded-[1.35rem] border border-brand-blue/10 bg-white/88 p-5"
          >
            <p className="text-xs font-semibold tracking-[0.16em] text-brand-green uppercase">
              {item.label}
            </p>
            <p className="mt-3 font-display text-3xl leading-none font-semibold text-brand-blue-deep">
              {item.dateLabel}
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-700">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </article>
  );
}
