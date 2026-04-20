import Image from "next/image";
import Link from "next/link";
import type { MediaTopic } from "@/lib/media-coverage";
import { ArrowRightIcon, DocumentIcon, MegaphoneIcon } from "@/src/components/ui/site-icons";

type MediaCoverageFeatureCardProps = {
  topic: MediaTopic;
  accent?: boolean;
  priority?: boolean;
  ctaLabel?: string;
};

export function MediaCoverageFeatureCard({
  topic,
  accent = false,
  priority = false,
  ctaLabel = "Review media dossier",
}: MediaCoverageFeatureCardProps) {
  return (
    <Link
      href={`/media-coverage/${topic.slug}`}
      className={
        accent
          ? "group relative overflow-hidden rounded-[1.9rem] border border-brand-blue/12 bg-brand-soft-blue/45 p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6"
          : "group relative overflow-hidden rounded-[1.9rem] border border-brand-blue/8 bg-white/92 p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6"
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-brand-green/10 blur-2xl"
      />

      <div className="relative">
        <div className="relative aspect-[5/3] overflow-hidden rounded-[1.3rem] border border-brand-blue/10 bg-white/70">
          <Image
            src={topic.featuredImage ?? topic.publications[0]?.image ?? "/brand/taag-logo.webp"}
            alt={topic.publications[0]?.alt ?? topic.title}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 24vw, (min-width: 768px) 45vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1 rounded-full border border-brand-green/15 bg-brand-soft px-3 py-1 font-semibold tracking-[0.16em] text-brand-green uppercase">
            <MegaphoneIcon className="h-3.5 w-3.5" />
            {topic.shortTitle ?? "Press dossier"}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-brand-blue/8 bg-white/80 px-2.5 py-1">
            <DocumentIcon className="h-3.5 w-3.5 text-brand-blue" />
            {topic.publications.length} publication
            {topic.publications.length === 1 ? "" : "s"}
          </span>
        </div>

        <h3 className="mt-4 font-display text-[1.72rem] font-bold leading-[1.12] tracking-[-0.02em] text-brand-blue-deep">
          {topic.title}
        </h3>

        <p className="mt-3 text-[0.96rem] leading-[1.8] text-slate-700">
          {topic.summary}
        </p>

        <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-deep">
          {ctaLabel}
          <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
