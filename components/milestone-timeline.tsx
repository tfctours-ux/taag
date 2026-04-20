import { cn } from "@/lib/utils";

export type MilestoneItem = {
  label: string;
  title: string;
  description: string;
};

type MilestoneTimelineProps = {
  items: MilestoneItem[];
  className?: string;
};

export function MilestoneTimeline({ items, className }: MilestoneTimelineProps) {
  return (
    <div className={cn("relative", className)}>
      {/* Vertical connector line — offset to sit behind step badges */}
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-[1.375rem] top-10 hidden w-px bg-gradient-to-b from-brand-blue/20 via-brand-blue/10 to-transparent sm:block"
      />

      <ol className="grid gap-4">
        {items.map((item, index) => (
          <li
            key={`${item.label}-${item.title}`}
            className="relative overflow-hidden rounded-2xl border border-brand-blue/8 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md sm:grid sm:grid-cols-[auto_1fr] sm:items-start sm:gap-6"
          >
            {/* Step badge */}
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue text-xs font-bold tracking-wide text-white shadow-sm">
              {item.label}
            </div>

            {/* Content */}
            <div className="mt-4 sm:mt-0">
              {/* Step number hint on mobile */}
              <p className="mb-1 text-xs font-semibold tracking-[0.14em] text-brand-green uppercase sm:hidden">
                Step {index + 1}
              </p>
              <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-brand-blue-deep">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.description}
              </p>
            </div>

            {/* Subtle right-edge accent stripe */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 right-0 top-0 w-1 rounded-r-2xl bg-brand-blue/6"
            />
          </li>
        ))}
      </ol>
    </div>
  );
}