import Image from "next/image";
import {
  complaintReviewStandards,
  taagComplaintSupportImage,
} from "@/lib/taag-visuals";

export function ComplaintAwarenessPanel() {
  return (
    <article className="relative overflow-hidden rounded-[2.25rem] border border-brand-blue/10 bg-white p-7 shadow-[0_40px_100px_-60px_rgba(7,44,84,0.28)] sm:p-9 lg:p-10">
      <div className="h-1 absolute inset-x-0 top-0 bg-gradient-to-r from-brand-blue/50 via-brand-green/60 to-brand-blue-deep/40 rounded-t-[2.25rem]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-60 w-60 rounded-full bg-brand-soft-blue/50 blur-[80px]" />

      <div className="relative grid gap-10 xl:grid-cols-[1.05fr_0.95fr] xl:items-start">

        {/* Left */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-soft px-3.5 py-1.5">
            <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-green" />
            <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-green uppercase">Complaint awareness</p>
          </div>
          <h2 className="mt-5 text-balance font-display text-[2rem] font-bold leading-[1.06] tracking-[-0.022em] text-brand-blue-deep sm:text-[2.5rem]">
            Complaint review is strongest when the record is clear, complete, and factual.
          </h2>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-[1.88] text-slate-600">
            TAAG expects complaints to be presented in an orderly format that
            identifies the parties involved, the service record in question, and
            the outcome being requested. Clear information supports fairer and
            faster review.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {complaintReviewStandards.map((item, index) => (
              <article
                key={item.title}
                className={
                  index % 2 === 1
                    ? "relative overflow-hidden rounded-[1.5rem] border border-brand-blue/14 bg-brand-blue-deep p-5 text-white"
                    : "rounded-[1.5rem] border border-brand-blue/10 bg-white p-5 shadow-sm"
                }
              >
                {index % 2 === 1 && (
                  <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-brand-green/20 blur-[24px]" />
                )}
                <div className="relative">
                  <div className={
                    index % 2 === 1
                      ? "flex h-7 w-7 items-center justify-center rounded-full border border-white/14 bg-white/10 text-[0.65rem] font-bold text-white"
                      : "flex h-7 w-7 items-center justify-center rounded-full bg-brand-blue-deep text-[0.65rem] font-bold text-white"
                  }>
                    {index + 1}
                  </div>
                  <h3 className={
                    index % 2 === 1
                      ? "mt-3.5 font-display text-[1.3rem] font-bold leading-[1.1] tracking-[-0.018em] text-white"
                      : "mt-3.5 font-display text-[1.3rem] font-bold leading-[1.1] tracking-[-0.018em] text-brand-blue-deep"
                  }>
                    {item.title}
                  </h3>
                  <p className={
                    index % 2 === 1
                      ? "mt-2.5 text-[0.88rem] leading-[1.75] text-slate-300"
                      : "mt-2.5 text-[0.88rem] leading-[1.75] text-slate-600"
                  }>
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Right — image + notes */}
        <div className="space-y-3">
          <figure className="relative overflow-hidden rounded-[1.75rem] border border-brand-blue/10 bg-white shadow-sm">
            <div className="relative aspect-[5/4]">
              <Image
                src={taagComplaintSupportImage.src}
                alt={taagComplaintSupportImage.alt}
                fill
                sizes="(min-width: 1280px) 34vw, (min-width: 768px) 45vw, 100vw"
                className={`object-cover ${taagComplaintSupportImage.imageClassName ?? "object-center"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[0.67rem] font-bold tracking-[0.2em] text-emerald-300 uppercase">Formal handling</p>
                <p className="mt-2 max-w-sm text-[0.92rem] leading-[1.65] text-white">{taagComplaintSupportImage.description}</p>
              </figcaption>
            </div>
          </figure>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[1.3rem] border border-brand-blue/10 bg-white p-4 shadow-sm">
              <p className="text-[0.67rem] font-bold tracking-[0.2em] text-brand-blue uppercase">Scope note</p>
              <p className="mt-2 text-[0.86rem] leading-[1.72] text-slate-600">
                TAAG&apos;s role is to review, clarify, and facilitate within association scope. It is not a court, regulator, or automatic refund authority.
              </p>
            </div>
            <div className="rounded-[1.3rem] border border-brand-green/14 bg-brand-soft p-4">
              <p className="text-[0.67rem] font-bold tracking-[0.2em] text-brand-green uppercase">Preparation note</p>
              <p className="mt-2 text-[0.86rem] leading-[1.72] text-slate-600">
                Well-prepared complaint files reduce avoidable delay and help the Secretariat determine whether the issue falls within TAAG&apos;s formal review route.
              </p>
            </div>
          </div>
        </div>

      </div>
    </article>
  );
}
