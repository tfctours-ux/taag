import { PageContainer } from "@/components/page-container";

type BriefSummaryBlockProps = {
  eyebrow: string;
  title: string;
  summary: string;
  points: string[];
};

export function BriefSummaryBlock({
  eyebrow,
  title,
  summary,
  points,
}: BriefSummaryBlockProps) {
  return (
    <section className="section-rule py-12">
      <PageContainer>
        <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">

          {/* Left — summary card */}
          <article className="relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white p-8 shadow-[0_32px_80px_-48px_rgba(7,44,84,0.28)] sm:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-brand-soft-blue/50 blur-[70px]" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-soft px-3.5 py-1.5">
                <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-green" />
                <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-green uppercase">{eyebrow}</p>
              </div>
              <h2 className="mt-5 text-balance font-display text-[2rem] font-bold leading-[1.06] tracking-[-0.022em] text-brand-blue-deep sm:text-[2.5rem]">
                {title}
              </h2>
              <p className="mt-5 text-[1.02rem] leading-[1.88] text-slate-600">{summary}</p>
            </div>
          </article>

          {/* Right — key points card */}
          <article className="relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-brand-blue-deep p-8 text-white sm:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -left-8 -top-8 h-40 w-40 rounded-full bg-brand-green/15 blur-[50px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-8 right-0 h-32 w-32 rounded-full bg-brand-blue/60 blur-[40px]" />
            <div className="relative">
              <p className="text-[0.67rem] font-bold tracking-[0.22em] text-emerald-300 uppercase">Key points</p>
              <ul className="mt-6 space-y-2.5">
                {points.map((point, i) => (
                <li
                  key={point}
                  className="flex items-start gap-3.5 rounded-[1.1rem] border border-white/10 bg-white/7 px-4 py-3.5"
                >
                  <span aria-hidden="true" className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/15 text-[0.6rem] font-bold text-emerald-300">
                    {i + 1}
                  </span>
                  <span className="text-[0.93rem] leading-[1.75] text-slate-200">{point}</span>
                </li>
              ))}
              </ul>
            </div>
          </article>

        </div>
      </PageContainer>
    </section>
  );
}
