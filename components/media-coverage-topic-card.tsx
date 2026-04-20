import Image from "next/image";
import Link from "next/link";
import type { MediaTopic } from "@/lib/media-coverage";
import {
  ArrowRightIcon,
  CalendarIcon,
  DocumentIcon,
  MegaphoneIcon,
} from "@/src/components/ui/site-icons";

type MediaCoverageTopicCardProps = {
  topic: MediaTopic;
  href: string;
  priority?: boolean;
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

export function MediaCoverageTopicCard({
  topic,
  href,
  priority = false,
}: MediaCoverageTopicCardProps) {
  const publicationCount = topic.publications.length;
  const formattedDate = formatDate(topic.date);
  const thumbnail = topic.featuredImage ?? topic.publications[0]?.image;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white shadow-[0_28px_80px_-48px_rgba(7,44,84,0.35)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_40px_100px_-50px_rgba(7,44,84,0.45)]">

      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden bg-brand-soft-blue/30">
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt={topic.publications[0]?.alt ?? topic.title}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw"
            className="object-cover object-top transition-transform duration-600 group-hover:scale-[1.04]"
          />
        ) : null}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-deep/80 via-brand-blue-deep/20 to-transparent" />

        {/* Category pill — bottom left */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/12 px-3 py-1 text-[0.66rem] font-bold tracking-[0.2em] text-white uppercase backdrop-blur-sm">
            <MegaphoneIcon className="h-3 w-3" />
            {formatCategory(topic.category)}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-brand-blue-deep/60 px-2.5 py-1 text-[0.72rem] font-semibold text-white/90 backdrop-blur-sm">
            <DocumentIcon className="h-3 w-3 text-emerald-300" />
            {publicationCount}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">

        {/* Date */}
        {formattedDate ? (
          <div className="flex items-center gap-2">
            <CalendarIcon className="h-3.5 w-3.5 text-brand-green" />
            <span className="text-[0.8rem] text-slate-500">{formattedDate}</span>
          </div>
        ) : null}

        {/* Title */}
        <h3 className="mt-4 text-balance font-display text-[1.6rem] font-bold leading-[1.1] tracking-[-0.02em] text-brand-blue-deep sm:text-[1.75rem]">
          {topic.title}
        </h3>

        {/* Summary */}
        <p className="mt-3 flex-1 text-[0.93rem] leading-[1.82] text-slate-600">
          {topic.summary}
        </p>

        {/* Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {topic.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-brand-blue/8 bg-slate-50 px-2.5 py-0.5 text-[0.68rem] font-medium tracking-[0.1em] text-slate-500 uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-6 flex items-center justify-between border-t border-brand-blue/6 pt-5">
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-[0.88rem] font-bold tracking-[0.02em] text-brand-blue-deep transition-colors duration-150 hover:text-brand-blue"
          >
            View full dossier
            <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-blue/10 bg-slate-50 transition-colors duration-200 group-hover:border-brand-blue/20 group-hover:bg-brand-soft-blue/50">
            <ArrowRightIcon className="h-3.5 w-3.5 text-brand-blue transition-transform duration-200 group-hover:translate-x-0.5" />
          </div>
        </div>

      </div>
    </article>
  );
}
