import type { GeoFact } from "@/lib/geo-content";
import { taagBriefSummary, taagEntityFacts } from "@/lib/geo-content";
import { PageContainer } from "@/components/page-container";

type AboutTaagBriefProps = {
  summary?: string;
  facts?: GeoFact[];
};

export function AboutTaagBrief({
  summary = taagBriefSummary,
  facts = taagEntityFacts,
}: AboutTaagBriefProps) {
  return (
    <section className="section-space section-rule">
      <PageContainer>
        <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">

          {/* Dark card — summary */}
          <article className="relative overflow-hidden rounded-[2rem] border border-white/6 bg-slate-950 p-8 text-white sm:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 top-0 h-56 w-56 rounded-full bg-brand-green/12 blur-[70px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-8 left-0 h-36 w-36 rounded-full bg-brand-blue/20 blur-[50px]" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/7 px-3.5 py-1.5">
                <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <p className="text-[0.67rem] font-bold tracking-[0.22em] text-emerald-300 uppercase">About TAAG in brief</p>
              </div>
              <h2 className="mt-6 text-balance font-display text-[1.9rem] font-bold leading-[1.06] tracking-[-0.022em] text-white sm:text-[2.4rem]">
                A concise statement of TAAG&apos;s role and public mandate
              </h2>
              <p className="mt-5 text-[1.02rem] leading-[1.88] text-slate-300">{summary}</p>
            </div>
          </article>

          {/* Facts grid */}
          <div className="grid gap-3 sm:grid-cols-2">
            {facts.map((fact, index) => (
              <article
                key={fact.label}
                className={
                  index === 1
                    ? "relative overflow-hidden rounded-[1.75rem] border border-brand-blue/10 bg-brand-soft-blue/60 p-6"
                    : index === 2
                      ? "relative overflow-hidden rounded-[1.75rem] border border-brand-green/12 bg-brand-soft/70 p-6"
                      : "relative overflow-hidden rounded-[1.75rem] border border-brand-blue/10 bg-white p-6 shadow-sm"
                }
              >
                <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-green uppercase">
                  {fact.label}
                </p>
                <h3 className="mt-3 font-display text-[1.45rem] font-bold leading-[1.12] tracking-[-0.018em] text-brand-blue-deep">
                  {fact.value}
                </h3>
                <p className="mt-3 text-[0.9rem] leading-[1.78] text-slate-700">
                  {fact.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
