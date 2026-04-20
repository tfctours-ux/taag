import type { GeoQuestionAnswer } from "@/lib/geo-content";
import { PageContainer } from "@/components/page-container";

type QuestionAnswerGridProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: GeoQuestionAnswer[];
};

export function QuestionAnswerGrid({
  eyebrow,
  title,
  description,
  items,
}: QuestionAnswerGridProps) {
  return (
    <section className="section-space section-rule">
      <PageContainer>
        {/* Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-soft px-3.5 py-1.5">
            <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-green" />
            <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-green uppercase">{eyebrow}</p>
          </div>
          <h2 className="mt-5 text-balance font-display text-[2.1rem] font-bold leading-[1.06] tracking-[-0.022em] text-brand-blue-deep sm:text-[2.7rem]">
            {title}
          </h2>
          <p className="mt-4 text-[1.02rem] leading-[1.88] text-slate-600">{description}</p>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {items.map((item, index) => (
            <article
              key={item.question}
              className={
                index === 1
                  ? "relative overflow-hidden rounded-[1.75rem] border border-brand-blue/14 bg-brand-blue-deep p-7 text-white"
                  : "relative overflow-hidden rounded-[1.75rem] border border-brand-blue/10 bg-white p-7 shadow-sm"
              }
            >
              {index === 1 && (
                <div aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-brand-green/20 blur-[40px]" />
              )}
              <div className="relative">
                <p
                  className={
                    index === 1
                      ? "text-[0.66rem] font-bold tracking-[0.22em] text-emerald-300 uppercase"
                      : "text-[0.66rem] font-bold tracking-[0.22em] text-brand-blue uppercase"
                  }
                >
                  {item.question}
                </p>
                <p
                  className={
                    index === 1
                      ? "mt-4 text-[0.95rem] leading-[1.8] text-slate-200"
                      : "mt-4 text-[0.95rem] leading-[1.8] text-slate-700"
                  }
                >
                  {item.answer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
