import Image from "next/image";
import type { PublicationItem } from "@/lib/media-coverage";

type MediaCoveragePublicationStripProps = {
  publications: PublicationItem[];
};

const dateFormatter = new Intl.DateTimeFormat("en-PK", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

function formatShortDate(date?: string) {
  if (!date) return null;
  return dateFormatter.format(new Date(`${date}T00:00:00`));
}

export function MediaCoveragePublicationStrip({
  publications,
}: MediaCoveragePublicationStripProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {publications.map((publication) => (
        <article
          key={publication.id}
          className="group relative overflow-hidden rounded-[1.5rem] border border-brand-blue/10 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
        >
          <div className="flex items-stretch gap-0">
            {/* Thumbnail */}
            <div className="relative w-[4.5rem] shrink-0 overflow-hidden rounded-l-[1.4rem] bg-brand-soft-blue/30">
              <Image
                src={publication.image}
                alt={publication.alt}
                fill
                sizes="72px"
                className="object-cover object-top"
              />
            </div>

            {/* Content */}
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 px-4 py-4">
              <p className="text-[0.66rem] font-bold tracking-[0.2em] text-brand-green uppercase">
                {publication.language === "en" ? "English" : publication.language === "mixed" ? "Mixed" : "Urdu"}
              </p>
              <h3 className="truncate text-[0.92rem] font-semibold leading-snug text-brand-blue-deep">
                {publication.publicationName}
              </h3>
              <p className="text-[0.82rem] text-slate-500">
                {publication.city
                  ? `${publication.city}${formatShortDate(publication.date) ? " · " + formatShortDate(publication.date) : ""}`
                  : formatShortDate(publication.date) ?? "Print edition"}
              </p>
            </div>

            {/* Right accent bar */}
            <div className="w-1 shrink-0 rounded-r-[1.4rem] bg-gradient-to-b from-brand-green/30 via-brand-blue/20 to-transparent" />
          </div>
        </article>
      ))}
    </div>
  );
}
