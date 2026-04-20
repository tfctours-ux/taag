import type { FeeStructureConfig } from "@/lib/site-content";
import { SectionHeading } from "@/components/section-heading";

type FeeStructurePanelProps = {
  config: FeeStructureConfig;
};

export function FeeStructurePanel({ config }: FeeStructurePanelProps) {
  return (
    <section className="space-y-8">
      <div className="surface-card p-7 sm:p-8">
        <SectionHeading
          eyebrow={config.caption}
          title="Membership fee categories at a glance"
          description={config.description}
        />

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {config.rows.map((row) => (
            <article
              key={row.item}
              className="rounded-[1.35rem] border border-brand-blue/10 bg-slate-50/90 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl leading-none font-semibold text-brand-blue-deep">
                    {row.item}
                  </h3>
                  <p className="mt-2 text-sm font-semibold tracking-[0.14em] text-brand-green uppercase">
                    {row.timing}
                  </p>
                </div>
                {row.statusLabel ? (
                  <span className="rounded-full border border-brand-green/14 bg-brand-soft px-3 py-1 text-xs font-semibold tracking-[0.12em] text-brand-green uppercase">
                    {row.statusLabel}
                  </span>
                ) : null}
              </div>
              <p className="mt-5 text-2xl font-semibold text-brand-blue-deep">
                {row.amount}
              </p>
              <p className="mt-4 text-sm leading-7 text-slate-700">
                {row.detail}
              </p>
            </article>
          ))}
        </div>
      </div>

      <article className="surface-card-blue overflow-hidden p-7 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
              Fee schedule table
            </p>
            <h2 className="mt-3 font-display text-3xl leading-none font-semibold text-brand-blue-deep">
              Detailed fee structure
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-700">
            This table presents the approved fee categories in a single view.
            Amounts should always be read with the latest TAAG circular or
            Secretariat instruction.
          </p>
        </div>

        <div className="mt-6 overflow-hidden rounded-[1.4rem] border border-brand-blue/10 bg-white">
          <div className="overflow-x-auto">
            <table className="info-table min-w-[44rem]">
              <thead>
                <tr>
                  <th scope="col">Fee Category</th>
                  <th scope="col">Amount</th>
                  <th scope="col">When It Applies</th>
                  <th scope="col">Guidance</th>
                </tr>
              </thead>
              <tbody>
                {config.rows.map((row) => (
                  <tr key={row.item}>
                    <th scope="row">{row.item}</th>
                    <td>{row.amount}</td>
                    <td>{row.timing}</td>
                    <td>{row.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </article>

      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <article className="surface-card p-7 sm:p-8">
          <p className="text-sm font-semibold tracking-[0.18em] text-brand-green uppercase">
            {config.notesTitle}
          </p>
          <ul className="mt-5 grid gap-3">
            {config.notes.map((note) => (
              <li
                key={note}
                className="rounded-[1rem] border border-brand-green/12 bg-brand-soft/60 px-4 py-4 text-sm leading-7 text-slate-700"
              >
                {note}
              </li>
            ))}
          </ul>
        </article>

        <article className="surface-card-dark p-7 sm:p-8">
          <p className="text-sm font-semibold tracking-[0.18em] text-emerald-300 uppercase">
            {config.policyTitle}
          </p>
          <ul className="mt-5 grid gap-3">
            {config.policyItems.map((item) => (
              <li
                key={item}
                className="rounded-[1rem] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-slate-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
