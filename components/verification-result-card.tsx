import type { VerificationRecord } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import { CheckCircleIcon } from "@/src/components/ui/site-icons";

type VerificationResultCardProps = {
  record: VerificationRecord;
};

const statusConfig = {
  verified: {
    dot: "bg-brand-green",
    badge: "border-brand-green/18 bg-brand-soft text-brand-green-deep",
  },
  review: {
    dot: "bg-brand-blue/60",
    badge: "border-brand-blue/14 bg-brand-soft-blue/60 text-brand-blue",
  },
  default: {
    dot: "bg-slate-300",
    badge: "border-slate-200 bg-slate-100 text-slate-600",
  },
} as const;

function getStatusConfig(status: string) {
  if (status === "verified") return statusConfig.verified;
  if (status === "review") return statusConfig.review;
  return statusConfig.default;
}

type FieldItem = { label: string; value: string };

function DetailField({ label, value }: FieldItem) {
  return (
    <div className="rounded-xl border border-brand-blue/8 bg-white/80 px-4 py-4">
      <div className="flex items-center gap-2">
        <span aria-hidden="true" className="inline-block h-1 w-1 rounded-full bg-brand-green/70" />
        <p className="text-xs font-semibold tracking-[0.14em] text-brand-green uppercase">
          {label}
        </p>
      </div>
      <p className="mt-2.5 text-sm leading-6 text-slate-700">{value}</p>
    </div>
  );
}

export function VerificationResultCard({ record }: VerificationResultCardProps) {
  const status = getStatusConfig(record.status);

  const fields: FieldItem[] = [
    { label: "City", value: record.city },
    { label: "Contact", value: record.contact },
    { label: "Membership reference", value: record.membershipId },
    { label: "Contact number", value: record.phoneNumber },
  ];

  return (
    <article className="overflow-hidden rounded-2xl border border-brand-blue/10 bg-brand-soft-blue/40 shadow-sm">
      {/* Header */}
      <div className="border-b border-brand-blue/8 px-6 py-6 sm:px-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-brand-blue/50" />
              <p className="text-xs font-semibold tracking-[0.16em] text-brand-blue uppercase">
                Verification result
              </p>
            </div>
            <h3 className="mt-3 font-display text-3xl font-bold leading-snug tracking-tight text-brand-blue-deep">
              {record.agencyName}
            </h3>
          </div>

          {/* Status badge */}
          <span
            className={cn(
              "inline-flex w-fit items-center gap-2 self-start rounded-full border px-3.5 py-1.5 text-xs font-semibold",
              status.badge,
            )}
          >
            <span aria-hidden="true" className={cn("inline-block h-1.5 w-1.5 rounded-full", status.dot)} />
            {record.statusLabel}
          </span>
        </div>
      </div>

      {/* Detail grid */}
      <div className="px-6 py-6 sm:px-7">
        <div className="grid gap-3 md:grid-cols-2">
          {fields.map((f) => (
            <DetailField key={f.label} label={f.label} value={f.value} />
          ))}
        </div>

        {record.validity && (
          <div className="mt-3 flex items-start gap-3 rounded-xl border border-brand-green/12 bg-brand-soft/60 px-4 py-4">
            <CheckCircleIcon className="mt-0.5 text-brand-green" />
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-brand-green uppercase">
                Validity note
              </p>
              <p className="mt-1.5 text-sm leading-6 text-slate-700">{record.validity}</p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
