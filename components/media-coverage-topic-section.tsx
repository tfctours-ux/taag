import Image from "next/image";
import Link from "next/link";
import type { MediaTopic, PublicationItem } from "@/lib/media-coverage";
import {
  ArrowRightIcon,
  CalendarIcon,
  DocumentIcon,
  MapPinIcon,
} from "@/src/components/ui/site-icons";

type MediaCoverageTopicSectionProps = {
  topic: MediaTopic;
  href?: string;
};

const dateFormatter = new Intl.DateTimeFormat("en-PK", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

function formatDate(date?: string) {
  if (!date) return null;

  return dateFormatter.format(new Date(`${date}T00:00:00`));
}

function formatCategory(category: string) {
  return category.replace(/-/g, " ");
}

function formatLanguage(language: PublicationItem["language"]) {
  if (language === "ur") return "Urdu";
  if (language === "en") return "English";

  return "Mixed";
}

export function MediaCoverageTopicSection({
  topic,
  href,
}: MediaCoverageTopicSectionProps) {
  const formattedDate = formatDate(topic.date);
  const publicationCount = topic.publications.length;

  return (
    <section
      id={topic.slug}
      className="scroll-mt-28 overflow-hidden rounded-[2.25rem] border border-brand-blue/10 bg-white shadow-[0_32px_90px_-54px_rgba(7,44,84,0.35)]"
      aria-labelledby={`${topic.slug}-title`}
    >
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-brand-blue/40 via-brand-green/50 to-brand-blue-deep/30" />

      <div className="grid gap-0 lg:grid-cols-[0.82fr_1.18fr]">

        {/* Left column — topic info */}
        <div className="flex flex-col justify-between border-b border-brand-blue/8 p-7 lg:border-b-0 lg:border-r lg:p-9 lg:p-10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-soft px-3.5 py-1.5">
              <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-green" />
              <p className="text-[0.66rem] font-bold tracking-[0.22em] text-brand-green uppercase">{formatCategory(topic.category)}</p>
            </div>

            <h3
              id={`${topic.slug}-title`}
              className="mt-5 text-balance font-display text-[1.9rem] font-bold leading-[1.06] tracking-[-0.022em] text-brand-blue-deep sm:text-[2.2rem]"
            >
              {topic.title}
            </h3>

            <p className="mt-4 text-[0.96rem] leading-[1.88] text-slate-600">
              {topic.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {formattedDate ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/8 bg-slate-50 px-3 py-1.5 text-[0.8rem] text-slate-500">
                  <CalendarIcon className="h-3.5 w-3.5 text-brand-green" />
                  {formattedDate}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/8 bg-slate-50 px-3 py-1.5 text-[0.8rem] text-slate-500">
                <DocumentIcon className="h-3.5 w-3.5 text-brand-blue" />
                {publicationCount} publication{publicationCount === 1 ? "" : "s"}
              </span>
            </div>

            {topic.importance ? (
              <div className="mt-6 rounded-2xl border border-brand-blue/8 bg-slate-50 px-5 py-4">
                <p className="text-[0.66rem] font-bold tracking-[0.2em] text-brand-blue uppercase">Archive note</p>
                <p className="mt-2 text-[0.88rem] leading-[1.78] text-slate-700">{topic.importance}</p>
              </div>
            ) : null}

            <div className="mt-5 flex flex-wrap gap-1.5">
              {topic.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-brand-blue/8 bg-white px-2.5 py-0.5 text-[0.66rem] font-medium tracking-[0.1em] text-slate-500 uppercase shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {href ? (
            <div className="mt-8">
              <Link
                href={href}
                className="inline-flex items-center gap-2 rounded-full border border-brand-blue/12 bg-brand-soft-blue/40 px-5 py-2.5 text-[0.86rem] font-bold tracking-[0.02em] text-brand-blue-deep transition-colors duration-150 hover:bg-brand-soft-blue"
              >
                Open dedicated dossier
                <ArrowRightIcon />
              </Link>
            </div>
          ) : null}
        </div>

        {/* Right column — publication cards grid */}
        <div className="p-6 sm:p-7 lg:p-8">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {topic.publications.map((publication) => (
              <article
                key={publication.id}
                className="group overflow-hidden rounded-[1.4rem] border border-brand-blue/8 bg-white transition-shadow duration-200 hover:shadow-md"
              >
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden bg-brand-soft-blue/25">
                  <Image
                    src={publication.image}
                    alt={publication.alt}
                    fill
                    sizes="(min-width: 1280px) 16vw, (min-width: 640px) 30vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-deep/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <p className="text-[0.6rem] font-bold tracking-[0.18em] text-emerald-300 uppercase">
                      {formatLanguage(publication.language)}
                    </p>
                    <p className="mt-0.5 text-[0.78rem] font-semibold leading-snug text-white">
                      {publication.publicationName}
                    </p>
                  </div>
                </div>

                {/* Card footer */}
                <div className="px-4 py-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {publication.city ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-brand-blue/8 bg-slate-50 px-2.5 py-0.5 text-[0.7rem] text-slate-500">
                        <MapPinIcon className="h-3 w-3 text-brand-blue" />
                        {publication.city}
                      </span>
                    ) : null}
                    {publication.date ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-brand-blue/8 bg-slate-50 px-2.5 py-0.5 text-[0.7rem] text-slate-500">
                        <CalendarIcon className="h-3 w-3 text-brand-green" />
                        {formatDate(publication.date)}
                      </span>
                    ) : null}
                  </div>
                  {(publication.summaryEn ?? publication.notes) ? (
                    <p className="mt-2 text-[0.8rem] leading-[1.7] text-slate-600 line-clamp-2">
                      {publication.summaryEn ?? publication.notes}
                    </p>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
