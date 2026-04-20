import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BriefSummaryBlock } from "@/components/brief-summary-block";
import { ContactInfoBlock } from "@/components/contact-info-block";
import { QuestionAnswerGrid } from "@/components/question-answer-grid";
import { StructuredData } from "@/components/seo/structured-data";
import { CTASection } from "@/components/cta-section";
import { MilestoneTimeline } from "@/components/milestone-timeline";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { SectionHeading } from "@/components/section-heading";
import { pageGeoQuestions, pageGeoSummaries } from "@/lib/geo-content";
import { ArrowRightIcon } from "@/src/components/ui/site-icons";
import {
  aboutPillars,
  aboutMemberSupport,
  aboutMissionVision,
  aboutPublicSupport,
  aboutRepresentationBlocks,
  aboutTradeMilestones,
  associationPrinciples,
  associationShortName,
} from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "About Travel Agencies Association Gujranwala",
  description:
    "Learn how TAAG represents the travel agencies association in Gujranwala through member support, public guidance, governance, and responsible trade coordination.",
  path: "/about",
  keywords: [
    "travel agencies association gujranwala",
    "about taag gujranwala",
    "travel trade association gujranwala",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "About TAAG", path: "/about" },
];

export default function AboutPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        data={[
          getBreadcrumbSchema(breadcrumbs),
          getWebPageSchema({
            path: "/about",
            title: "About Travel Agencies Association Gujranwala",
            description:
              "About TAAG, the formal trade association for travel agencies in Gujranwala.",
            type: "AboutPage",
          }),
        ]}
      />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="About TAAG"
        title="TAAG is the official representative platform for Gujranwala's travel trade."
        description="TAAG provides an institutional framework for travel agencies in Gujranwala, supporting members through published procedures while offering the public a clear route for guidance, complaints, and official contact."
        highlights={[
          "Official representation for Gujranwala's travel agencies",
          "Structured member support, public guidance, and service routes",
          "Institution-first communication grounded in process and continuity",
        ]}
        actions={[
          { href: "/membership", label: "Membership Overview" },
          { href: "/contact", label: "Contact Secretariat", variant: "secondary" },
        ]}
        panelEyebrow="Association identity"
        panelTitle="TAAG states its role, process, and representation clearly."
        panelDescription="TAAG presents itself as a disciplined association presence: locally rooted, formally structured, and responsible in how it serves members, stakeholders, and the wider public."
        panelImageAlt="TAAG emblem representing the association overview page"
      />

      <BriefSummaryBlock
        eyebrow={pageGeoSummaries.about.eyebrow}
        title={pageGeoSummaries.about.title}
        summary={pageGeoSummaries.about.summary}
        points={pageGeoSummaries.about.points}
      />

      <QuestionAnswerGrid
        eyebrow="Quick answers"
        title="Core questions about TAAG"
        description="These answers explain TAAG's role, whom it represents, and the basis of its public mandate."
        items={pageGeoQuestions.about}
      />

      <section className="section-space">
        <PageContainer>

          {/* Header + prose */}
          <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <SectionHeading
              eyebrow="Association overview"
              title="TAAG gives the local travel trade a defined representative platform."
              description="TAAG exists to support representation, procedural clarity, and responsible association communication within Gujranwala's travel trade."
            />

            <article className="relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white p-8 shadow-[0_32px_80px_-48px_rgba(7,44,84,0.25)] sm:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-brand-soft-blue/50 blur-[70px]" />
              <div className="relative grid gap-5 text-[1.02rem] leading-[1.88] text-slate-600">
                <p>
                  Travel agencies operate in a sector where documentation,
                  coordination, and public confidence matter. TAAG provides a
                  collective association identity so those responsibilities are
                  not approached in isolation.
                </p>
                <p>
                  The association provides a structured channel for member
                  support, sector coordination, and official communication with
                  the wider public.
                </p>
                <p>
                  TAAG therefore explains its role in institutional terms:
                  what it represents, how it serves, and why orderly
                  trade-facing communication benefits both agencies and the
                  public.
                </p>
              </div>
            </article>
          </div>

          {/* Pillar cards */}
          <div className="mt-10 grid gap-3 lg:grid-cols-3">
            {aboutPillars.map((item, index) => (
              <article
                key={item.title}
                className={
                  index === 1
                    ? "relative overflow-hidden rounded-[1.75rem] border border-brand-blue/14 bg-brand-blue-deep p-7 text-white"
                    : "relative overflow-hidden rounded-[1.75rem] border border-brand-blue/10 bg-white p-7 shadow-sm"
                }
              >
                {index === 1 && (
                  <div aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-brand-green/20 blur-[40px]" />
                )}
                <div className="relative">
                  <div className="flex items-center gap-2.5">
                    <div className={
                      index === 1
                        ? "flex h-5 w-5 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/15"
                        : "flex h-5 w-5 items-center justify-center rounded-full border border-brand-green/22 bg-brand-soft"
                    }>
                      <span aria-hidden="true" className={index === 1 ? "block h-1.5 w-1.5 rounded-full bg-emerald-400" : "block h-1.5 w-1.5 rounded-full bg-brand-green"} />
                    </div>
                    <p className={index === 1 ? "text-[0.66rem] font-bold tracking-[0.22em] text-emerald-300 uppercase" : "text-[0.66rem] font-bold tracking-[0.22em] text-brand-green uppercase"}>
                      {item.title}
                    </p>
                  </div>
                  <p className={index === 1 ? "mt-5 text-[0.93rem] leading-[1.8] text-slate-300" : "mt-5 text-[0.93rem] leading-[1.8] text-slate-600"}>
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <SectionHeading
            eyebrow="Mission and vision"
            title="TAAG states its purpose through service, representation, and continuity."
            description="The association's mission and vision are expressed through clear trade representation, disciplined support routes, and a public presence that reflects institutional responsibility."
          />

          {/* Mission / Vision cards */}
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {aboutMissionVision.map((item, index) => (
              <article
                key={item.label}
                className={
                  index === 0
                    ? "relative overflow-hidden rounded-[2rem] border border-white/6 bg-slate-950 p-8 text-white sm:p-10"
                    : "relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white p-8 shadow-sm sm:p-10"
                }
              >
                {index === 0 && (
                  <>
                    <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-brand-green/12 blur-[70px]" />
                    <div aria-hidden="true" className="pointer-events-none absolute -bottom-8 left-0 h-36 w-36 rounded-full bg-brand-blue/20 blur-[50px]" />
                  </>
                )}
                {index === 1 && (
                  <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full bg-brand-soft-blue/55 blur-[60px]" />
                )}
                <div className="relative">
                  <div className={
                    index === 0
                      ? "inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-3.5 py-1.5"
                      : "inline-flex items-center gap-2 rounded-full border border-brand-blue/14 bg-brand-soft-blue/50 px-3.5 py-1.5"
                  }>
                    <span aria-hidden="true" className={index === 0 ? "block h-1.5 w-1.5 rounded-full bg-emerald-400" : "block h-1.5 w-1.5 rounded-full bg-brand-blue"} />
                    <p className={index === 0 ? "text-[0.67rem] font-bold tracking-[0.22em] text-emerald-300 uppercase" : "text-[0.67rem] font-bold tracking-[0.22em] text-brand-blue uppercase"}>
                      {item.label}
                    </p>
                  </div>
                  <h3 className={
                    index === 0
                      ? "mt-6 text-balance font-display text-[1.9rem] font-bold leading-[1.06] tracking-[-0.022em] text-white sm:text-[2.4rem]"
                      : "mt-6 text-balance font-display text-[1.9rem] font-bold leading-[1.06] tracking-[-0.022em] text-brand-blue-deep sm:text-[2.4rem]"
                  }>
                    {item.title}
                  </h3>
                  <p className={index === 0 ? "mt-5 text-[1.02rem] leading-[1.88] text-slate-300" : "mt-5 text-[1.02rem] leading-[1.88] text-slate-600"}>
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Principles */}
          <div className="mt-5 relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white p-8 shadow-sm sm:p-9">
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-soft-blue/50 blur-[65px]" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-soft px-3.5 py-1.5">
                <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-green" />
                <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-green uppercase">Guiding principles</p>
              </div>
              <ul className="mt-7 grid gap-2.5 md:grid-cols-2 xl:grid-cols-3">
                {associationPrinciples.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 rounded-[1.2rem] border border-brand-blue/8 bg-slate-50/80 px-4 py-3.5"
                >
                  <span aria-hidden="true" className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-blue-deep text-[0.6rem] font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-[0.9rem] leading-[1.75] text-slate-700">{item}</span>
                </li>
              ))}
              </ul>
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Why TAAG matters"
            title="Local trade confidence grows when representation is orderly and visible."
            description="TAAG helps give Gujranwala's travel trade a more coherent institutional shape, improving how agencies communicate with stakeholders and how the public understands the association's role."
          />
            <MilestoneTimeline items={aboutTradeMilestones} />
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="For members"
              title="TAAG supports members through defined association functions."
              description="The association is most useful when members can identify the correct route for admission, verification, service support, and governance participation without relying on informal channels."
            />
            <Link href="/membership" className="btn-secondary shrink-0 inline-flex items-center gap-2">
              Membership Overview <ArrowRightIcon />
            </Link>
          </div>
          <div className="mt-10 grid gap-3 lg:grid-cols-3">
            {aboutMemberSupport.map((item, index) => (
              <ContactInfoBlock
                key={item.title}
                label={item.label}
                title={item.title}
                description={item.description}
                href={item.href}
                linkLabel={item.linkLabel}
                tone={index === 1 ? "soft" : "default"}
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="For customers and the public"
              title="The association also serves as a public point of guidance and reference."
              description="TAAG helps the public understand how to approach the Secretariat, how to structure complaints responsibly, and why clear records improve the handling of travel-trade matters."
            />
            <Link href="/contact" className="btn-secondary shrink-0 inline-flex items-center gap-2">
              Contact Secretariat <ArrowRightIcon />
            </Link>
          </div>
          <div className="mt-10 grid gap-3 lg:grid-cols-3">
            {aboutPublicSupport.map((item, index) => (
              <ContactInfoBlock
                key={item.title}
                label={item.label}
                title={item.title}
                description={item.description}
                href={item.href}
                linkLabel={item.linkLabel}
                tone={index === 1 ? "dark" : "default"}
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">

            {/* Dark leadership card */}
            <article className="relative overflow-hidden rounded-[2.25rem] border border-white/6 bg-slate-950 p-8 text-white sm:p-10">
              {/* Top accent bar */}
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-[2.25rem] bg-gradient-to-r from-brand-blue/60 via-brand-green/70 to-brand-blue-deep/50" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-12 top-8 h-60 w-60 rounded-full bg-brand-green/10 blur-[80px]" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 left-4 h-40 w-40 rounded-full bg-brand-blue/20 blur-[55px]" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-3.5 py-1.5">
                  <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <p className="text-[0.67rem] font-bold tracking-[0.22em] text-emerald-300 uppercase">Leadership and representation</p>
                </div>

                <h2 className="mt-6 text-balance font-display text-[1.9rem] font-bold leading-[1.06] tracking-[-0.022em] text-white sm:text-[2.3rem]">
                  TAAG leadership is presented through a clear public structure.
                </h2>

                <p className="mt-5 text-[1.02rem] leading-[1.88] text-slate-300">
                  TAAG&apos;s representation is exercised through office-bearers, an
                  executive body, and Secretariat administration. Current names
                  and designations are published and updated through official
                  association notice so the public record remains orderly and current.
                </p>

                <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
                  <div className="shrink-0 overflow-hidden rounded-2xl border border-white/12 bg-white/7 p-4">
                    <Image
                      src="/brand/taag-logo-light.webp"
                      alt={`${associationShortName} emblem used alongside the leadership and representation section`}
                      width={100}
                      height={100}
                      sizes="100px"
                    />
                  </div>
                  <ul className="grid gap-2.5">
                    {[
                      "Office-bearer details follow official election and notification records.",
                      "Committee and Secretariat roles are clearly distinguished for members and the public.",
                      "Representation becomes more credible when structure, notice, and continuity are visible on the website.",
                    ].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 rounded-[1.1rem] border border-white/10 bg-white/6 px-4 py-3"
                      >
                        <span aria-hidden="true" className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span className="text-[0.9rem] leading-[1.72] text-slate-200">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link href="/president" className="btn-secondary inline-flex items-center gap-2">
                    President Profile <ArrowRightIcon />
                  </Link>
                  <Link href="/media-coverage" className="btn-quiet inline-flex items-center gap-2">
                    Media Coverage Archive
                  </Link>
                </div>
              </div>
            </article>

            {/* Representation blocks */}
            <div className="grid gap-3">
              {aboutRepresentationBlocks.map((item, index) => (
                <ContactInfoBlock
                  key={item.title}
                  label={item.label}
                  title={item.title}
                  description={item.description}
                  tone={index === 1 ? "soft" : "default"}
                />
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <CTASection
        eyebrow="Membership and contact"
        title="Use the official TAAG routes when you need membership support or formal association contact."
        description="Review the membership routes if you are approaching TAAG as an agency, or contact the Secretariat when a matter requires official communication."
        actions={[
          { href: "/membership/apply-online", label: "Apply Online" },
          { href: "/contact", label: "Contact Secretariat", variant: "quiet" },
        ]}
      />
    </main>
  );
}
