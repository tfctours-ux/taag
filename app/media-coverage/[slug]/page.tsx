import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/cta-section";
import { MediaCoveragePublicationDossier } from "@/components/media-coverage-publication-dossier";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { StructuredData } from "@/components/seo/structured-data";
import {
  getAllMediaTopics,
  getMediaTopicBySlug,
  getMediaTopicPublicationReferences,
} from "@/lib/media-coverage";
import {
  absoluteUrl,
  buildMetadata,
  getArticleSchema,
  getOrganizationSchema,
  getBreadcrumbSchema,
  getWebPageSchema,
} from "@/lib/seo";
import {
  CalendarIcon,
  DocumentIcon,
  MegaphoneIcon,
} from "@/src/components/ui/site-icons";

type MediaCoverageDetailPageProps = {
  params: Promise<{ slug: string }>;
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

export async function generateStaticParams() {
  return getAllMediaTopics().map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({
  params,
}: MediaCoverageDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getMediaTopicBySlug(slug);

  if (!topic) {
    return {
      title: "Media Coverage",
    };
  }

  return buildMetadata({
    title: `${topic.shortTitle ?? topic.title} | TAAG Media Coverage`,
    description: topic.summary,
    path: `/media-coverage/${topic.slug}`,
    type: "article",
    keywords: [
      "taag media coverage",
      "taag press coverage",
      topic.title.toLowerCase(),
      ...topic.tags.slice(0, 4),
    ],
    image: topic.featuredImage,
  });
}

export default async function MediaCoverageDetailPage({
  params,
}: MediaCoverageDetailPageProps) {
  const { slug } = await params;
  const topic = getMediaTopicBySlug(slug);

  if (!topic) {
    notFound();
  }

  const formattedDate = formatDate(topic.date);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Media Coverage", path: "/media-coverage" },
    { name: topic.shortTitle ?? topic.title, path: `/media-coverage/${topic.slug}` },
  ];
  const publicationReferences = getMediaTopicPublicationReferences(topic);
  const publicationListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${topic.title} publication record`,
    itemListElement: topic.publications.map((publication, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${publication.publicationName} clipping`,
      image: absoluteUrl(publication.image),
      description:
        publication.summaryEn ??
        publication.notes ??
        `Archived clipping from ${publication.publicationName} carrying this TAAG media topic.`,
    })),
  };

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        data={[
          getOrganizationSchema(),
          getBreadcrumbSchema(breadcrumbs),
          getWebPageSchema({
            path: `/media-coverage/${topic.slug}`,
            title: topic.title,
            description: topic.summary,
            type: "CollectionPage",
          }),
          getArticleSchema({
            path: `/media-coverage/${topic.slug}`,
            headline: topic.title,
            description: topic.summary,
            image: topic.featuredImage,
            datePublished: topic.date,
            articleSection: formatCategory(topic.category),
            keywords: topic.tags,
            mentions: publicationReferences,
          }),
          publicationListSchema,
        ]}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Media Coverage Dossier"
        title={topic.title}
        description={topic.summary}
        highlights={[
          `${topic.publications.length} publication records preserved for this issue`,
          topic.importance ?? "This topic is preserved as part of TAAG's formal press archive.",
          "Presented as an institutional dossier rather than a standalone gallery.",
        ]}
        actions={[
          { href: "#publication-gallery", label: "Review Publication Gallery" },
          {
            href: "/media-coverage",
            label: "Back to Media Archive",
            variant: "secondary",
          },
        ]}
        panelEyebrow="Dossier profile"
        panelTitle="A grouped record of how this issue appeared in the press."
        panelDescription="This page consolidates repeated coverage of the same TAAG issue, statement, or institutional event so the press record remains legible, authoritative, and easy to review."
        panelImageSrc={topic.featuredImage}
        panelImageAlt={topic.publications[0]?.alt ?? topic.title}
      />

      <section className="section-space">
        <PageContainer>
          <article className="surface-card-soft mb-10 p-7 sm:p-8">
            <div className="grid gap-6 xl:grid-cols-[1.04fr_0.96fr] xl:items-start">
              <div>
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-green uppercase">
                  Dossier summary
                </p>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-brand-blue-deep">
                  This page explains the issue, TAAG&apos;s position, and the publication record carrying the coverage.
                </h2>
                <p className="mt-5 text-[1.02rem] leading-[1.85] text-slate-700">
                  Travel Agencies Association Gujranwala (TAAG) is the central
                  entity on this page. The dossier explains the issue in clear
                  terms, summarises TAAG&apos;s visible public position, and keeps
                  the supporting press references together in one documented
                  archive record.
                </p>
              </div>

              <div className="grid gap-3">
                <div className="rounded-[1.2rem] border border-brand-blue/10 bg-white/85 px-4 py-4 text-sm leading-7 text-slate-700">
                  <span className="font-semibold text-brand-blue-deep">
                    TAAG entity:
                  </span>{" "}
                  Travel Agencies Association Gujranwala.
                </div>
                <div className="rounded-[1.2rem] border border-brand-blue/10 bg-white/85 px-4 py-4 text-sm leading-7 text-slate-700">
                  <span className="font-semibold text-brand-blue-deep">
                    Issue explained:
                  </span>{" "}
                  {topic.summary}
                </div>
                <div className="rounded-[1.2rem] border border-brand-blue/10 bg-white/85 px-4 py-4 text-sm leading-7 text-slate-700">
                  <span className="font-semibold text-brand-blue-deep">
                    Publication references:
                  </span>{" "}
                  {publicationReferences.join(", ")}.
                </div>
              </div>
            </div>
          </article>

          <div className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="space-y-8">
              <article className="surface-card p-7 sm:p-8">
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-green uppercase">
                  Issue summary
                </p>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-brand-blue-deep">
                  This topic preserves one coherent media issue file.
                </h2>
                <p className="mt-5 text-[1.02rem] leading-[1.85] text-slate-700">
                  {topic.summary}
                </p>
              </article>

              <article className="surface-card-dark relative overflow-hidden p-7 sm:p-8">
                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-brand-green/18 blur-3xl" />
                <div className="relative">
                  <p className="text-sm font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                    Why it matters
                  </p>
                  <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-white">
                    This dossier records the significance of the press coverage.
                  </h2>
                  <p className="mt-5 text-[1.02rem] leading-[1.85] text-slate-200">
                    {topic.importance ??
                      "This topic remains important because it preserves a visible press record of TAAG's public positioning on the issue."}
                  </p>
                </div>
              </article>

              {topic.summaryUr ? (
                <article className="surface-card-soft p-7 sm:p-8">
                  <p className="text-sm font-semibold tracking-[0.18em] text-brand-green uppercase">
                    Urdu summary
                  </p>
                  <p className="mt-5 text-right text-base leading-9 text-slate-700" dir="rtl">
                    {topic.summaryUr}
                  </p>
                </article>
              ) : null}
            </div>

            <aside className="space-y-6">
              <article className="surface-card-blue p-7 sm:p-8">
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
                  Topic profile
                </p>
                <div className="mt-5 grid gap-3">
                  <div className="rounded-[1rem] border border-brand-blue/10 bg-white/80 px-4 py-4 text-sm text-slate-700">
                    <div className="inline-flex items-center gap-2 font-semibold text-brand-blue-deep">
                      <MegaphoneIcon className="h-4 w-4 text-brand-green" />
                      Category
                    </div>
                    <p className="mt-2 leading-7">{formatCategory(topic.category)}</p>
                  </div>

                  {formattedDate ? (
                    <div className="rounded-[1rem] border border-brand-blue/10 bg-white/80 px-4 py-4 text-sm text-slate-700">
                      <div className="inline-flex items-center gap-2 font-semibold text-brand-blue-deep">
                        <CalendarIcon className="h-4 w-4 text-brand-green" />
                        Date
                      </div>
                      <p className="mt-2 leading-7">{formattedDate}</p>
                    </div>
                  ) : null}

                  <div className="rounded-[1rem] border border-brand-blue/10 bg-white/80 px-4 py-4 text-sm text-slate-700">
                    <div className="inline-flex items-center gap-2 font-semibold text-brand-blue-deep">
                      <DocumentIcon className="h-4 w-4 text-brand-blue" />
                      Publication count
                    </div>
                    <p className="mt-2 leading-7">
                      {topic.publications.length} archived clipping
                      {topic.publications.length === 1 ? "" : "s"}
                    </p>
                  </div>
                </div>
              </article>

              <article className="surface-card p-7">
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
                  Tags
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {topic.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-brand-blue/10 bg-slate-50 px-3 py-1 text-xs font-medium tracking-[0.08em] text-slate-600 uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>

              <article className="surface-card-dark p-7">
                <p className="text-sm font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                  Archive navigation
                </p>
                <div className="mt-5 grid gap-3">
                  <Link
                    href="/media-coverage"
                    className="rounded-[1rem] border border-white/10 bg-white/6 px-4 py-3 text-sm leading-6 text-slate-200 transition hover:bg-white/10"
                  >
                    Return to the full media archive
                  </Link>
                  <Link
                    href="/about"
                    className="rounded-[1rem] border border-white/10 bg-white/6 px-4 py-3 text-sm leading-6 text-slate-200 transition hover:bg-white/10"
                  >
                    Review TAAG&apos;s institutional profile
                  </Link>
                  <Link
                    href="/contact"
                    className="rounded-[1rem] border border-white/10 bg-white/6 px-4 py-3 text-sm leading-6 text-slate-200 transition hover:bg-white/10"
                  >
                    Contact the Secretariat
                  </Link>
                  <Link
                    href="/president"
                    className="rounded-[1rem] border border-white/10 bg-white/6 px-4 py-3 text-sm leading-6 text-slate-200 transition hover:bg-white/10"
                  >
                    President profile and featured coverage
                  </Link>
                </div>
              </article>
            </aside>
          </div>
        </PageContainer>
      </section>

      <section id="publication-gallery" className="section-space section-rule">
        <PageContainer>
          <SectionHeading
            eyebrow="Press evidence"
            title="Publication gallery and dossier cards"
            description="The gallery preserves a clear visual review of the clippings, while the publication cards below record masthead details, location data when visible, and concise archive notes for each item."
          />

          <div className="mt-12">
            <MediaCoveragePublicationDossier
              publications={topic.publications}
              topicTitle={topic.title}
              topicShortTitle={topic.shortTitle}
            />
          </div>
        </PageContainer>
      </section>

      <CTASection
        eyebrow="TAAG media archive"
        title="Continue through the archive, the association profile, or Secretariat contact."
        description="Continue exploring the broader TAAG press archive, review the association's institutional profile, or contact the Secretariat if this media topic requires formal follow-up or reference."
        actions={[
          { href: "/media-coverage", label: "Back to Media Coverage" },
          { href: "/about", label: "About TAAG", variant: "quiet" },
          { href: "/contact", label: "Contact Secretariat", variant: "secondary" },
        ]}
      />
    </main>
  );
}
