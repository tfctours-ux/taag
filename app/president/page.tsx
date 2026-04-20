import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTASection } from "@/components/cta-section";
import { MediaCoverageFeatureCard } from "@/components/media-coverage-feature-card";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { StructuredData } from "@/components/seo/structured-data";
import { absoluteUrl, buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { presidentPressProfile } from "@/lib/president-profile";
import { ArrowRightIcon } from "@/src/components/ui/site-icons";

export const metadata: Metadata = buildMetadata({
  title: "President | Travel Agencies Association Gujranwala",
  description:
    "The office of the TAAG president — connecting association leadership with public statements, trade advocacy, and a documented press record.",
  path: "/president",
  keywords: [
    "taag president",
    "travel agencies association gujranwala president",
    "taag leadership",
    "taag media coverage",
  ],
  image: presidentPressProfile.profileImage,
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "President", path: "/president" },
];

const latestFeaturedDate = presidentPressProfile.featuredTopics
  .map((topic) => topic.date)
  .filter((date): date is string => Boolean(date))
  .sort()
  .at(-1);

const totalFeaturedPublications = presidentPressProfile.featuredTopics.reduce(
  (count, topic) => count + topic.publications.length,
  0,
);

const featuredTopicsSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "TAAG president featured media coverage",
  itemListElement: presidentPressProfile.featuredTopics.map((topic, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: topic.title,
    url: absoluteUrl(`/media-coverage/${topic.slug}`),
    description: topic.summary,
  })),
};

export default function PresidentPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        data={[
          getBreadcrumbSchema(breadcrumbs),
          getWebPageSchema({
            path: "/president",
            title: "President | Travel Agencies Association Gujranwala",
            description:
              "The TAAG president's office — formal leadership profile, public positions, and press record.",
          }),
          featuredTopicsSchema,
        ]}
      />

      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="President"
        title="The office of the TAAG president."
        description="A profile of TAAG's presidential leadership — the public positions it holds, the issues it advocates on, and the press record that documents its work."
        highlights={[
          presidentPressProfile.role,
          `${totalFeaturedPublications} press clippings across featured topics`,
          latestFeaturedDate
            ? `Latest coverage dated ${latestFeaturedDate}`
            : "Featured topics drawn from the current media archive",
        ]}
        actions={[
          { href: "#featured-coverage", label: "View Press Coverage" },
          { href: "/media-coverage", label: "Full Media Archive", variant: "secondary" },
        ]}
        panelEyebrow="President"
        panelTitle={presidentPressProfile.displayName}
        panelDescription={presidentPressProfile.nameStatusNote}
        panelImageSrc={presidentPressProfile.profileImage}
        panelImageAlt={presidentPressProfile.profileImageAlt}
      />

      {/* ── Profile + Leadership Summary ── */}
      <section className="section-space">
        <PageContainer>
          <div className="grid gap-8 xl:grid-cols-[0.92fr_1.08fr]">

            {/* Left: profile card */}
            <article className="surface-card overflow-hidden p-0">
              {/* Decorative top rule */}
              <div className="h-[3px] w-full bg-gradient-to-r from-brand-blue via-brand-green to-brand-blue-deep" />

              <div className="p-7 sm:p-8">
                <p className="text-[0.67rem] font-bold tracking-[0.24em] text-brand-green uppercase">
                  {"President's profile"}
                </p>

                {/* Name with left border accent */}
                <div className="mt-5 border-l-[3px] border-brand-blue/20 pl-5">
                  <p className="text-[0.67rem] font-bold tracking-[0.2em] text-brand-blue uppercase">Name</p>
                  <h2 className="mt-1.5 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-brand-blue-deep">
                    {presidentPressProfile.displayName}
                  </h2>
                </div>

                {/* Role with left border accent */}
                <div className="mt-5 border-l-[3px] border-brand-green/35 pl-5">
                  <p className="text-[0.67rem] font-bold tracking-[0.2em] text-brand-blue uppercase">Role</p>
                  <p className="mt-1.5 text-[0.95rem] leading-[1.82] text-slate-700">
                    {presidentPressProfile.role}
                  </p>
                </div>

                {/* Portrait */}
                <div className="mt-7 overflow-hidden rounded-[1.4rem] border border-brand-blue/10 bg-brand-soft-blue/35">
                  <div className="relative aspect-[5/4]">
                    <Image
                      src={presidentPressProfile.profileImage}
                      alt={presidentPressProfile.profileImageAlt}
                      fill
                      priority
                      sizes="(min-width: 1280px) 30vw, (min-width: 768px) 44vw, 100vw"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-deep/30 to-transparent" />
                  </div>
                  <p className="border-t border-brand-blue/10 px-4 py-3 text-[0.87rem] leading-[1.78] text-slate-600">
                    {presidentPressProfile.profileImageCaption}
                  </p>
                </div>
              </div>
            </article>

            {/* Right: dark leadership card */}
            <article className="surface-card-dark relative overflow-hidden p-7 sm:p-8">
              <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-56 w-56 rounded-full bg-brand-green/12 blur-[80px]" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-12 left-0 h-40 w-40 rounded-full bg-brand-blue/20 blur-[60px]" />

              <div className="relative">
                <p className="text-[0.67rem] font-bold tracking-[0.24em] text-emerald-300 uppercase">
                  Leadership summary
                </p>

                <h2 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl">
                  Leading TAAG in public, on the record.
                </h2>

                {/* Pull quote */}
                <div className="mt-7 border-l-[3px] border-brand-green/50 pl-5">
                  <p className="text-[0.93rem] font-medium italic leading-[1.92] text-emerald-200/90">
                    {presidentPressProfile.leadershipSummary}
                  </p>
                </div>

                <p className="mt-6 text-[0.96rem] leading-[1.88] text-slate-300">
                  {presidentPressProfile.advocacySummary}
                </p>

                <p className="mt-4 text-[0.96rem] leading-[1.88] text-slate-400">
                  {presidentPressProfile.representationSummary}
                </p>

                {/* Stats strip */}
                <div className="mt-9 grid grid-cols-2 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/5">
                  <div className="px-5 py-4">
                    <p className="font-display text-3xl font-bold tracking-tight text-white">{totalFeaturedPublications}</p>
                    <p className="mt-1 text-[0.72rem] font-medium tracking-[0.14em] text-slate-400 uppercase">press clippings</p>
                  </div>
                  <div className="px-5 py-4">
                    <p className="font-display text-3xl font-bold tracking-tight text-white">{presidentPressProfile.featuredTopics.length}</p>
                    <p className="mt-1 text-[0.72rem] font-medium tracking-[0.14em] text-slate-400 uppercase">featured topics</p>
                  </div>
                </div>

                <div className="mt-8">
                  <Link href="#featured-coverage" className="btn-secondary-light inline-flex items-center gap-2">
                    View press coverage <ArrowRightIcon />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </PageContainer>
      </section>

      {/* ── Focus Areas ── */}
      <section className="section-space section-rule">
        <PageContainer>
          <SectionHeading
            eyebrow="Advocacy and responsibility"
            title="How the president's office operates."
            description="Three areas define the president's public role — each rooted in formal association responsibilities and evidenced through TAAG's documented press record."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {presidentPressProfile.focusAreas.map((item, index) => (
              <article
                key={item.title}
                className={[
                  "relative overflow-hidden p-7 sm:p-8",
                  index === 0 ? "surface-card" : "",
                  index === 1 ? "surface-card-blue" : "",
                  index === 2 ? "surface-card-soft" : "",
                ].join(" ")}
              >
                {/* Per-card top rule */}
                <div className={[
                  "absolute left-0 top-0 h-[3px] w-full",
                  index === 0 ? "bg-gradient-to-r from-transparent via-brand-blue to-transparent" : "",
                  index === 1 ? "bg-gradient-to-r from-transparent via-brand-green to-transparent" : "",
                  index === 2 ? "bg-gradient-to-r from-transparent via-brand-blue-deep to-transparent" : "",
                ].join(" ")} />

                {/* Numbered index badge */}
                <div className="flex h-7 w-7 items-center justify-center rounded-full border border-brand-blue/15 bg-brand-blue/8">
                  <span className="font-display text-[0.78rem] font-bold text-brand-blue">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="mt-5 text-[0.67rem] font-bold tracking-[0.22em] text-brand-green uppercase">
                  Focus area
                </p>
                <h3 className="mt-3 font-display text-[1.6rem] font-semibold leading-[1.14] tracking-[-0.018em] text-brand-blue-deep">
                  {item.title}
                </h3>
                <p className="mt-4 text-[0.95rem] leading-[1.88] text-slate-700">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* ── Featured Coverage ── */}
      <section id="featured-coverage" className="section-space section-rule">
        <PageContainer>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              {/* Editorial byline accent */}
              <div className="mb-4 flex items-center gap-3">
                <div className="h-px w-10 bg-brand-green" />
                <p className="text-[0.67rem] font-bold tracking-[0.24em] text-brand-green uppercase">
                  Press record
                </p>
              </div>
              <h2 className="font-display text-[2rem] font-bold leading-[1.08] tracking-[-0.022em] text-brand-blue-deep sm:text-[2.4rem]">
                Coverage that defines the office.
              </h2>
              <p className="mt-3 max-w-xl text-[0.95rem] leading-[1.88] text-slate-500">
                {/* eslint-disable-next-line react/no-unescaped-entities */}
                These topics show how TAAG's advocacy has been reported — grouped by issue rather than by date, so the full arc of each story stays visible in one place.
              </p>
            </div>
            <Link
              href="/media-coverage"
              className="btn-secondary shrink-0 inline-flex items-center gap-2"
            >
              Full media archive <ArrowRightIcon />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 xl:grid-cols-3">
            {presidentPressProfile.featuredTopics.map((topic, index) => (
              <MediaCoverageFeatureCard
                key={topic.slug}
                topic={topic}
                accent={index === 0}
                priority={index < 2}
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <CTASection
        eyebrow="Continue exploring TAAG"
        title="From the president's office to the wider institutional record."
        description="Review the full media archive for grouped press coverage, visit the About page for TAAG's formal structure, or reach the Secretariat directly for official correspondence."
        actions={[
          { href: "/media-coverage", label: "Media Coverage Archive" },
          { href: "/about", label: "About TAAG", variant: "quiet" },
          { href: "/contact", label: "Contact Secretariat", variant: "secondary" },
        ]}
      />
    </main>
  );
}
