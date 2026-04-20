import Link from "next/link";
import type {
  VerificationRecord,
  VerificationSearchQuery,
} from "@/lib/site-content";
import { VerificationResultCard } from "@/components/verification-result-card";
import {
  CheckCircleIcon,
  InfoIcon,
  SearchIcon,
} from "@/src/components/ui/site-icons";

type SearchState = "idle" | "results" | "none";

type MemberVerificationModuleProps = {
  basePath: string;
  query: Required<VerificationSearchQuery>;
  searchState: SearchState;
  records: VerificationRecord[];
};

export function MemberVerificationModule({
  basePath,
  query,
  searchState,
  records,
}: MemberVerificationModuleProps) {
  return (
    <section
      className="overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white shadow-sm"
      aria-labelledby="verification-module-title"
    >
      <div className="border-b border-brand-blue/8 bg-brand-soft/40 px-6 py-7 sm:px-8 sm:py-8">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-brand-green" />
          <p className="text-xs font-semibold tracking-[0.16em] text-brand-green uppercase">
            Verification search
          </p>
        </div>
        <h3
          id="verification-module-title"
          className="mt-4 max-w-2xl font-display text-3xl font-bold leading-snug tracking-tight text-brand-blue-deep"
        >
          Search the published association reference by agency name, membership
          ID, or phone number.
        </h3>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
          Use the search fields below to check whether an agency appears in
          TAAG&apos;s current website reference. Where the record requires final
          confirmation, the Secretariat remains the official source.
        </p>
      </div>

      <div className="px-6 py-7 sm:px-8 sm:py-8">
        <form className="grid gap-6" method="get" action={basePath}>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                id: "verification-agency-name",
                name: "agencyName",
                label: "Agency Name",
                type: "text",
                placeholder: "Enter the agency name",
                defaultValue: query.agencyName,
                autoComplete: "organization",
              },
              {
                id: "verification-membership-id",
                name: "membershipId",
                label: "Membership ID",
                type: "text",
                placeholder: "Enter the membership reference",
                defaultValue: query.membershipId,
                autoComplete: "off",
              },
              {
                id: "verification-phone-number",
                name: "phoneNumber",
                label: "Phone Number",
                type: "tel",
                placeholder: "Enter the recorded phone number",
                defaultValue: query.phoneNumber,
                autoComplete: "tel",
              },
            ].map((f) => (
              <div key={f.name}>
                <label className="field-label" htmlFor={f.id}>
                  {f.label}
                </label>
                <input
                  id={f.id}
                  name={f.name}
                  type={f.type}
                  className="field-input mt-2"
                  placeholder={f.placeholder}
                  defaultValue={f.defaultValue}
                  autoComplete={f.autoComplete}
                  aria-describedby={`${f.id}-hint`}
                />
                <p className="field-help mt-2" id={`${f.id}-hint`}>
                  Search by {f.label.toLowerCase()} if that reference is available.
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="submit" className="btn-primary inline-flex items-center gap-2">
              <SearchIcon />
              Search Verification
            </button>
            <Link href={basePath} className="btn-secondary">
              Clear Search
            </Link>
          </div>

          {/* State panels */}
          {searchState === "idle" && (
            <div className="rounded-2xl border border-brand-blue/8 bg-slate-50/70 px-5 py-5">
              <div className="flex items-center gap-2 text-brand-blue">
                <InfoIcon className="h-4 w-4" />
                <p className="text-xs font-semibold tracking-[0.14em] uppercase">
                  Ready to search
                </p>
              </div>
              <p className="mt-2.5 text-sm leading-7 text-slate-600">
                Start with the agency name, membership reference, or recorded
                phone number. Use the published result as a guide, then contact
                the Secretariat where final office confirmation is required.
              </p>
            </div>
          )}

          {searchState === "results" && (
            <div className="grid gap-4">
              <div className="flex items-start gap-3 rounded-2xl border border-brand-green/14 bg-brand-soft/60 px-5 py-4 text-sm leading-7 text-slate-700">
                <CheckCircleIcon className="mt-0.5 text-brand-green" />
                Search result shown from the current website reference. Official
                verification still depends on TAAG association records.
              </div>
              {records.map((record) => (
                <VerificationResultCard
                  key={`${record.membershipId}-${record.agencyName}`}
                  record={record}
                />
              ))}
            </div>
          )}

          {searchState === "none" && (
            <div className="rounded-2xl border border-brand-blue/8 bg-slate-50/70 px-5 py-5">
              <div className="flex items-center gap-2 text-brand-blue">
                <SearchIcon className="h-4 w-4" />
                <p className="text-xs font-semibold tracking-[0.14em] uppercase">
                  No results
                </p>
              </div>
              <p className="mt-2.5 text-sm leading-7 text-slate-600">
                No matching record was found in the current website reference.
                Try a different spelling, membership reference, or phone number,
                or contact the Secretariat for record-based confirmation.
              </p>
            </div>
          )}
        </form>

        {/* Info cards */}
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {[
            {
              label: "Why verification matters",
              body: "Verification helps customers and trade stakeholders confirm whether a business appears in TAAG's published association reference before relying on a claimed membership connection.",
            },
            {
              label: "How customers should use this page",
              body: "Search with the identifying information available, review the result carefully, and contact the Secretariat where official record confirmation or further clarification is required.",
            },
          ].map((card) => (
            <article
              key={card.label}
              className="rounded-2xl border border-brand-blue/8 bg-slate-50/60 px-5 py-5"
            >
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-brand-green" />
                <p className="text-xs font-semibold tracking-[0.14em] text-brand-green uppercase">
                  {card.label}
                </p>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{card.body}</p>
            </article>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-brand-blue/8 bg-brand-soft/40 px-5 py-4 text-sm leading-7 text-slate-600">
          <InfoIcon className="mt-0.5 text-brand-blue/60" />
          Official verification depends on association records. Website search
          results should be treated as guidance only and referred to the
          Secretariat where final confirmation is required.
        </div>
      </div>
    </section>
  );
}
