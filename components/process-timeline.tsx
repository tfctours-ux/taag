import type { TimelineStep } from "@/lib/site-content";
import { cn } from "@/lib/utils";

type ProcessTimelineProps = {
  eyebrow: string;
  title: string;
  description: string;
  steps: TimelineStep[];
  tone?: "green" | "blue";
};

export function ProcessTimeline({
  eyebrow,
  title,
  description,
  steps,
  tone = "blue",
}: ProcessTimelineProps) {
  return (
    <article
      className={cn(
        "overflow-hidden rounded-3xl border p-7 shadow-sm sm:p-8",
        tone === "green"
          ? "border-brand-green/12 bg-brand-soft/55"
          : "border-brand-blue/10 bg-brand-soft-blue/45",
      )}
    >
      <p
        className={cn(
          "text-[0.72rem] font-semibold tracking-[0.18em] uppercase",
          tone === "green" ? "text-brand-green" : "text-brand-blue",
        )}
      >
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-brand-blue-deep">
        {title}
      </h2>
      <p className="mt-4 max-w-3xl text-[1.02rem] leading-[1.85] text-slate-700">
        {description}
      </p>

      <ol className="mt-8 grid gap-4">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="rounded-[1.4rem] border border-brand-blue/10 bg-white/90 p-5"
          >
            <div className="flex items-start gap-4">
              <div
                className={cn(
                  "flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] text-sm font-bold",
                  tone === "green"
                    ? "bg-brand-green text-white"
                    : "bg-brand-blue text-white",
                )}
              >
                {index + 1}
              </div>
              <div>
                <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-brand-green uppercase">
                  {step.label}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-[1.12] tracking-[-0.02em] text-brand-blue-deep">
                  {step.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-[1.78] text-slate-700">
                  {step.description}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
