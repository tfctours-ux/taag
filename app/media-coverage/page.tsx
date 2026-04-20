import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MediaCoveragePublicationStrip } from "@/components/media-coverage-publication-strip";
import { MediaCoverageTopicCard } from "@/components/media-coverage-topic-card";
import { MediaCoverageTopicSection } from "@/components/media-coverage-topic-section";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { StructuredData } from "@/components/seo/structured-data";
import {
  getAllMediaPublications,
  getAllMediaTopics,
  getFeaturedMediaTopics,
} from "@/lib/media-coverage";
import {
  absoluteUrl,
  buildMetadata,
  getOrganizationSchema,
  getBreadcrumbSchema,
  getWebPageSchema,
} from "@/lib/seo";
import {
  CalendarIcon,
  DocumentIcon,
  MegaphoneIcon,
} from "@/src/components/ui/site-icons";

const pageTitle = "TAAG Media Coverage Archive";
const pageDescription =
  "A documented record of how Pakistan's press has covered the Travel Agencies Association Gujranwala — its statements, meetings, and public positions.";
const archiveFeatureImage = getFeaturedMediaTopics(1)[0]?.featuredImage;

export const metadata: Metadata = buildMetadata({
  title: pageTitle,
  description: pageDescription,
  path: "/media-coverage",
  image: archiveFeatureImage,
  keywords: [
    "taag media coverage",
    "taag press coverage",
    "travel agencies association gujranwala newspaper coverage",
    "taag public statements",
    "taag press archive",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Media Coverage", path: "/media-coverage" },
];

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

export default function MediaCoveragePage() {
  const mediaCoverageTopics = getAllMediaTopics();
  const mediaCoveragePublications = getAllMediaPublications();
  const featuredTopic = getFeaturedMediaTopics(1)[0] ?? mediaCoverageTopics[0];
  const totalTopics = mediaCoverageTopics.length;
  const totalPublications = mediaCoveragePublications.length;
  const publicationPreview = mediaCoveragePublications.slice(0, 8);
  const uniquePublications = new Set(
    mediaCoveragePublications.map((publication) =>
      `${publication.publicationName}-${publication.city ?? ""}`,
    ),
  ).size;
  const publicationReferences = Array.from(
    new Set(mediaCoveragePublications.map((publication) => publication.publicationName)),
  ).slice(0, 6);

  const topicListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "TAAG media coverage topics",
    itemListElement: mediaCoverageTopics.map((topic, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: topic.title,
      url: absoluteUrl(`/media-coverage/${topic.slug}`),
      description: topic.summary,
    })),
  };

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        data={[
          getOrganizationSchema(),
          getBreadcrumbSchema(breadcrumbs),
          getWebPageSchema({
            path: "/media-coverage",
            title: pageTitle,
            description: pageDescription,
            type: "CollectionPage",
          }),
          topicListSchema,
        ]}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Press Record"
        title="TAAG, as reported."
        description="A living archive of how Pakistan's newspapers have covered the Travel Agencies Association Gujranwala — from press statements and public objections to formal meetings and industry positions."
        highlights={[
          `${totalPublications} press clippings`,
          `${totalTopics} documented topics`,
          `${uniquePublications} publication sources`,
        ]}
        actions={[
          { href: "#featured-topic", label: "Read Featured Story" },
          { href: "#topic-archive", label: "Browse All Topics", variant: "secondary" },
        ]}
        panelEyebrow="Archive overview"
        panelTitle="The record, in print."
        panelDescription="Every clipping is grouped by its topic and preserved alongside its source publication."
      />

      {/* ── About the Archive ── */}
      <section className="section-space">
        <PageContainer>
          <article className="relative overflow-hidden rounded-[2.25rem] border border-brand-blue/10 bg-white shadow-[0_40px_120px_-50px_rgba(7,44,84,0.22)]">

            {/* Decorative top rule */}
            <div className="h-[3px] w-full bg-gradient-to-r from-brand-blue/0 via-brand-blue to-brand-green" />

            {/* Atmospheric glows */}
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-soft-blue/60 blur-[90px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 left-0 h-56 w-56 rounded-full bg-brand-soft/80 blur-[70px]" />

            <div className="relative p-8 sm:p-10 lg:p-14">
              <div className="grid gap-12 xl:grid-cols-[1.2fr_0.8fr] xl:items-start">

                {/* Left: editorial intro */}
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/25 bg-brand-soft px-3.5 py-1.5">
                    <span aria-hidden="true" className="block h-1.5 w-1.5 animate-pulse rounded-full bg-brand-green" />
                    <p className="text-[0.67rem] font-bold tracking-[0.24em] text-brand-green uppercase">About this archive</p>
                  </div>

                  <h2 className="mt-6 font-display text-[2.2rem] font-bold leading-[1.06] tracking-[-0.024em] text-brand-blue-deep sm:text-[2.75rem]">
                    The public record,<br className="hidden sm:block" /> preserved in one place.
                  </h2>

                  <p className="mt-5 max-w-xl text-[1.03rem] leading-[1.92] text-slate-600">
                    {/* eslint-disable-next-line react/no-unescaped-entities */}
                    When TAAG speaks — through press releases, public meetings, or formal objections — Pakistan's newspapers report it. This archive collects those reports, groups them by topic, and keeps the publication record intact so the full picture stays visible.
                  </p>

                  <p className="mt-4 max-w-xl text-[0.96rem] leading-[1.88] text-slate-500">
                    {/* eslint-disable-next-line react/no-unescaped-entities */}
                    TAAG, the Travel Agencies Association Gujranwala, has been an active voice in Pakistan's travel industry. The press coverage here spans industry disputes, government engagements, and association-led advocacy.
                  </p>
                </div>

                {/* Right: structured info cards */}
                <div className="space-y-3">
                  {[
                    {
                      label: "Who is TAAG",
                      text: "The Travel Agencies Association Gujranwala — a body representing travel and ticketing agencies in the Gujranwala region. The association is consistently referenced by this name across all covered publications.",
                    },
                    {
                      label: "How it's organised",
                      text: "Each topic groups the clippings that belong to the same story or issue, so related coverage stays together rather than scattering across dates.",
                    },
                    {
                      label: "Sources on record",
                      text: publicationReferences.join(", ") + ", and more.",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="group rounded-2xl border border-brand-blue/8 bg-gradient-to-br from-slate-50 to-white px-5 py-4 transition-shadow duration-300 hover:shadow-md"
                    >
                      <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-blue uppercase">{item.label}</p>
                      <p className="mt-1.5 text-[0.92rem] leading-[1.82] text-slate-700">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats row */}
              <div className="mt-10 grid grid-cols-3 divide-x divide-brand-blue/8 rounded-2xl border border-brand-blue/8 bg-slate-50/60">
                {[
                  { value: totalPublications, label: "press clippings" },
                  { value: totalTopics, label: "coverage topics" },
                  { value: uniquePublications, label: "publication sources" },
                ].map((stat) => (
                  <div key={stat.label} className="px-6 py-5 text-center">
                    <p className="font-display text-[2rem] font-bold leading-none tracking-tight text-brand-blue-deep">{stat.value}</p>
                    <p className="mt-1.5 text-[0.76rem] font-medium tracking-[0.14em] text-slate-500 uppercase">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* ── Publication strip ── */}
          <div className="mt-14">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-blue uppercase">From the archive</p>
                <h2 className="mt-2 font-display text-[1.9rem] font-bold leading-[1.1] tracking-[-0.02em] text-brand-blue-deep sm:text-[2.2rem]">
                  A sampling of clippings.
                </h2>
              </div>
              <p className="max-w-xs text-[0.92rem] leading-[1.78] text-slate-500">
                Each clipping is linked to its source publication and the topic it belongs to.
              </p>
            </div>

            <div className="mt-7">
              <MediaCoveragePublicationStrip publications={publicationPreview} />
            </div>
          </div>
        </PageContainer>
      </section>

      {/* ── Featured Topic ── */}
      <section id="featured-topic" className="section-space section-rule">
        <PageContainer>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/25 bg-brand-soft px-3.5 py-1.5">
              <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-green" />
              <p className="text-[0.67rem] font-bold tracking-[0.24em] text-brand-green uppercase">{"Editor's pick"}</p>
            </div>
            <p className="max-w-sm text-[0.92rem] leading-[1.78] text-slate-500">
              The coverage cluster with the most depth and publication breadth in the archive right now.
            </p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">

            {/* Left — feature card */}
            <article className="relative overflow-hidden rounded-[2.25rem] border border-brand-blue/10 bg-white shadow-[0_40px_100px_-60px_rgba(7,44,84,0.40)]">
              {/* Decorative top band */}
              <div className="h-[3px] w-full bg-gradient-to-r from-brand-blue via-brand-green to-brand-blue-deep" />

              <div className="p-8 sm:p-10">
                <div aria-hidden="true" className="pointer-events-none absolute right-0 top-8 h-52 w-52 rounded-full bg-brand-soft-blue/60 blur-[70px]" />

                <div className="relative">
                  {/* Meta row */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-green/20 bg-brand-soft px-3.5 py-1.5 text-[0.67rem] font-bold tracking-[0.2em] text-brand-green uppercase">
                      <MegaphoneIcon className="h-3.5 w-3.5" />
                      {formatCategory(featuredTopic.category)}
                    </span>
                    {featuredTopic.date ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/10 bg-slate-50 px-3 py-1.5 text-[0.82rem] text-slate-500">
                        <CalendarIcon className="h-3.5 w-3.5 text-brand-green" />
                        {formatDate(featuredTopic.date)}
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/10 bg-slate-50 px-3 py-1.5 text-[0.82rem] text-slate-500">
                      <DocumentIcon className="h-3.5 w-3.5 text-brand-blue" />
                      {featuredTopic.publications.length} {featuredTopic.publications.length === 1 ? "clipping" : "clippings"}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="mt-7 text-balance font-display text-[2.2rem] font-bold leading-[1.05] tracking-[-0.025em] text-brand-blue-deep sm:text-[2.8rem]">
                    {featuredTopic.title}
                  </h2>

                  {/* Summary */}
                  <p className="mt-5 max-w-2xl text-[1.02rem] leading-[1.92] text-slate-600">
                    {featuredTopic.summary}
                  </p>

                  {/* Importance callout */}
                  {featuredTopic.importance ? (
                    <div className="mt-7 flex gap-4 rounded-2xl border border-brand-blue/8 bg-gradient-to-br from-slate-50 to-white px-6 py-5">
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue/12">
                        <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-blue" />
                      </div>
                      <div>
                        <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-blue uppercase">Why this matters</p>
                        <p className="mt-2 text-[0.93rem] leading-[1.82] text-slate-700">{featuredTopic.importance}</p>
                      </div>
                    </div>
                  ) : null}

                  {/* Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {featuredTopic.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-brand-blue/10 bg-white px-3 py-1 text-[0.72rem] font-medium tracking-[0.1em] text-slate-500 uppercase shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="mt-9 flex items-center gap-4">
                    <Link
                      href={`/media-coverage/${featuredTopic.slug}`}
                      className="btn-primary"
                    >
                      Read full coverage
                    </Link>
                    <span className="text-[0.82rem] text-slate-400">
                      {featuredTopic.publications.length} source{featuredTopic.publications.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
              </div>
            </article>

            {/* Right — 2×2 publication thumbnails */}
            <div className="grid grid-cols-2 gap-3">
              {featuredTopic.publications.slice(0, 4).map((publication) => (
                <article
                  key={publication.id}
                  className="group overflow-hidden rounded-[1.5rem] border border-brand-blue/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-brand-soft-blue/30">
                    <Image
                      src={publication.image}
                      alt={publication.alt}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 35vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-deep/80 via-brand-blue-deep/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3">
                      <p className="text-[0.67rem] font-bold tracking-[0.18em] text-emerald-300 uppercase">
                        {publication.language === "en" ? "English" : "Urdu"}
                      </p>
                      <p className="mt-0.5 text-[0.82rem] font-semibold leading-snug text-white">
                        {publication.publicationName}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </PageContainer>
      </section>

      {/* ── Topic Archive Grid ── */}
      <section id="topic-archive" className="section-space section-rule">
        <PageContainer>
          <SectionHeading
            eyebrow="All topics"
            title="Every story, by topic."
            description="Each card links to a topic page where you'll find the full set of related clippings and their source publications."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {mediaCoverageTopics.map((topic, index) => (
              <MediaCoverageTopicCard
                key={topic.slug}
                topic={topic}
                href={`/media-coverage/${topic.slug}`}
                priority={index < 2}
              />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* ── Full Coverage by Topic ── */}
      <section className="section-space section-rule">
        <PageContainer>
          <SectionHeading
            eyebrow="Full archive"
            title="All coverage, in full."
            description="Every topic expanded — with all of its clippings laid out in one continuous view."
          />

          <div className="mt-12 space-y-8">
            {mediaCoverageTopics.map((topic) => (
              <MediaCoverageTopicSection
                key={topic.slug}
                topic={topic}
                href={`/media-coverage/${topic.slug}`}
              />
            ))}
          </div>
        </PageContainer>
      </section>
    </main>
  );
}
