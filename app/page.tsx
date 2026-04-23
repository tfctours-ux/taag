import type { Metadata } from "next";
import Link from "next/link";
import { AboutTaagBrief } from "@/components/about-taag-brief";
import { BriefSummaryBlock } from "@/components/brief-summary-block";
import { ComplaintAwarenessPanel } from "@/components/complaint-awareness-panel";
import { ContactInfoBlock } from "@/components/contact-info-block";
import { HomeHeroBackground } from "@/components/home-hero-background";
import { MediaCoverageFeatureCard } from "@/components/media-coverage-feature-card";
import { QuestionAnswerGrid } from "@/components/question-answer-grid";
import { StructuredData } from "@/components/seo/structured-data";
import { CTASection } from "@/components/cta-section";
import { PageContainer } from "@/components/page-container";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { getHomepageMediaTopics } from "@/lib/media-coverage";
import { buildMetadata, getWebPageSchema } from "@/lib/seo";
import { pageGeoQuestions, pageGeoSummaries } from "@/lib/geo-content";
import {
  ArrowRightIcon,
  getTrustBadgeIcon,
  siteIcons,
} from "@/src/components/ui/site-icons";
import {
  aboutPillars,
  associationName,
  contactBlocks,
  contactChecklist,
  governanceSteps,
  membershipDetails,
  serviceDetails,
} from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "Travel Agencies Association Gujranwala",
  description:
    "Official website of the Travel Agencies Association Gujranwala, providing membership routes, member verification, service guidance, documented media coverage, and Secretariat contact.",
  path: "/",
  keywords: [
    "travel agencies association gujranwala",
    "travel agency membership gujranwala",
    "travel agency verification gujranwala",
    "travel complaint gujranwala",
    "travel trade association gujranwala",
  ],
});

// ─── Static data ──────────────────────────────────────────────────────────────

const trustStrip = [
  {
    title: "Official Association",
    description:
      "TAAG is the formal trade association platform for travel agencies in Gujranwala.",
  },
  {
    title: "Membership Support",
    description:
      "The website publishes routes for membership intake, record updates, verification, and fee guidance.",
  },
  {
    title: "Public Guidance",
    description:
      "Customers and stakeholders can identify the correct association route before contacting the Secretariat.",
  },
  {
    title: "Complaint Facilitation",
    description:
      "Complaint review begins with a written record, supporting references, and a clearly stated request.",
  },
  {
    title: "Industry Coordination",
    description:
      "TAAG can support association-level follow-up where collective trade matters require organised liaison.",
  },
];

const heroFocus = [
  "Representation for the organised travel trade in Gujranwala",
  "Official routes for membership, services, verification, and notices",
  "Secretariat contact for members, applicants, customers, and stakeholders",
];

const membershipCardDescriptions: Record<string, string> = {
  "members-form":
    "Prepare or update the core agency record TAAG uses for membership review and file management.",
  "members-verification":
    "Check whether an agency appears in TAAG's published membership reference before relying on a claimed association link.",
  "apply-online":
    "Submit a structured membership application so the Secretariat receives a clear first record for scrutiny.",
  "fee-structure":
    "Review membership fee categories, payment timing, and the guidance that applies before any remittance is made.",
};

const serviceCardDescriptions: Record<string, string> = {
  "visa-recommendation-letter":
    "Recommendation support for documented member cases that may justify formal association confirmation.",
  "customer-complain":
    "Written complaint intake for travel-related grievances that fall within TAAG's facilitation role.",
  "airline-workshops-seminars":
    "Association-coordinated workshops and seminars on airline procedures, policy updates, and operational readiness.",
  "airline-agreements":
    "Collective liaison with airlines where recurring issues affect member agencies and require organised follow-up.",
  "trade-dispute-resolution":
    "First-level facilitation for documented trade disputes where structured communication may reduce escalation.",
  "travel-agency-registration-process":
    "Guidance on preparing a review-ready registration file before approaching the relevant authority.",
};

const complaintChecklist = [
  "Identify the agency, booking reference, or service matter involved.",
  "Present a short written chronology instead of informal fragments.",
  "Attach receipts, correspondence, or tickets where available.",
  "Request a clear outcome so the Secretariat can route the case properly.",
];

const contactPreviewPoints = [
  "Membership matters should be linked to the correct membership route where possible.",
  "Service requests are easier to review when all supporting references are attached together.",
  "Written correspondence should identify the responsible person and a direct contact number.",
  "Where dates, rates, or committee matters apply, official association notices remain the governing reference.",
];

// ─── Arrow icon — shared across CTAs ─────────────────────────────────────────
// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const complaintRoute = serviceDetails.find(
    (d) => d.slug === "customer-complain",
  );
  const homeSummary = pageGeoSummaries.home;
  const featuredMediaTopics = getHomepageMediaTopics(3);

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        data={getWebPageSchema({
          path: "/",
          title: "Travel Agencies Association Gujranwala",
          description:
            "Official homepage of the Travel Agencies Association Gujranwala with membership, verification, services, media record, and Secretariat contact.",
          type: "CollectionPage",
        })}
      />
      {/* ══ 1. HERO ═══════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden border-b border-brand-blue/8">
        <HomeHeroBackground />

        <PageContainer className="relative z-10">
          <div className="flex min-h-[88vh] flex-col justify-end pb-16 pt-32 sm:pb-20 sm:pt-36 lg:min-h-[82vh] lg:pb-24 lg:pt-40">

            {/* Tag */}
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <p className="text-[0.72rem] font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                Official trade association
              </p>
            </div>

            {/* Heading */}
            <h1 className="mt-6 max-w-3xl text-balance font-display text-5xl font-bold leading-[1.06] tracking-[-0.025em] text-white sm:text-6xl xl:text-[4.75rem]">
              Official Association Platform for Travel Agencies in Gujranwala
            </h1>

            {/* Sub-label */}
            <p className="mt-4 text-[0.9rem] font-semibold tracking-[0.14em] text-emerald-300/90 uppercase">
              {associationName}
            </p>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-[1.05rem] leading-[1.88] text-white/80 sm:text-[1.15rem]">
              TAAG represents member travel agencies in Gujranwala and
              provides the official public routes for membership,
              verification, service requests, documented media record, and
              Secretariat contact.
            </p>

            {/* CTAs */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/membership/apply-online"
                className="btn-primary inline-flex items-center gap-2"
              >
                Start Membership Application <ArrowRightIcon />
              </Link>
              <Link href="/contact" className="btn-quiet inline-flex items-center gap-2">
                Contact the Secretariat <ArrowRightIcon />
              </Link>
            </div>

            {/* Focus cards */}
            <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
              {heroFocus.map((item) => (
                <article
                  key={item}
                  className="rounded-2xl border border-white/12 bg-white/8 p-4 backdrop-blur-sm"
                >
                  <p className="text-[0.92rem] leading-[1.75] text-white/80">{item}</p>
                </article>
              ))}
            </div>

          </div>
        </PageContainer>
      </section>

      {/* ══ 2. TRUST STRIP ════════════════════════════════════════════════════ */}
      <BriefSummaryBlock
        eyebrow={homeSummary.eyebrow}
        title={homeSummary.title}
        summary={homeSummary.summary}
        points={homeSummary.points}
      />

      <section
        aria-label="Key attributes"
        className="relative overflow-hidden border-b border-brand-blue/8 bg-white py-10"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-blue/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-green/12 to-transparent" />
        </div>
        <PageContainer>
          <div className="grid gap-2.5 md:grid-cols-2 xl:grid-cols-5">
            {trustStrip.map((item, index) => (
              <TrustBadgeCard key={item.title} item={item} accent={index === 3} />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* ══ 3. ABOUT ══════════════════════════════════════════════════════════ */}
      <QuestionAnswerGrid
        eyebrow="Quick answers"
        title="Why this website exists"
        description="These answers explain TAAG's official role and help agencies, applicants, and the public use the correct association route with confidence."
        items={pageGeoQuestions.home}
      />

      <section className="section-space section-rule">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">

            {/* Left */}
            <div className="space-y-8">
              <SectionHeading
                eyebrow="About TAAG"
                title="TAAG represents the organised travel trade in Gujranwala through documented procedure and Secretariat coordination."
                description="The association supports members, guides the public, and maintains official routes for record-based communication."
              />
              <Link href="/about" className="btn-secondary inline-flex items-center gap-2">
                Read About TAAG <ArrowRightIcon />
              </Link>
            </div>

            {/* Right — pillar cards */}
            <div className="grid gap-3 md:grid-cols-3">
              {aboutPillars.map((item, index) => (
                <article
                  key={item.title}
                  className={
                    index === 1
                      ? "relative overflow-hidden rounded-[1.75rem] border border-brand-blue/14 bg-brand-blue-deep p-6 text-white"
                      : "relative overflow-hidden rounded-[1.75rem] border border-brand-blue/8 bg-white p-6 shadow-sm"
                  }
                >
                  {index === 1 && (
                    <div aria-hidden="true" className="pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full bg-brand-green/20 blur-[36px]" />
                  )}
                  <div className="relative">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={
                          index === 1
                            ? "inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                            : "inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green"
                        }
                      />
                      <p
                        className={
                          index === 1
                            ? "text-[0.66rem] font-bold tracking-[0.2em] text-emerald-300 uppercase"
                            : "text-[0.66rem] font-bold tracking-[0.2em] text-brand-green uppercase"
                        }
                      >
                        {item.title}
                      </p>
                    </div>
                    <p
                      className={
                        index === 1
                          ? "mt-4 text-[0.9rem] leading-[1.78] text-slate-200"
                          : "mt-4 text-[0.9rem] leading-[1.78] text-slate-600"
                      }
                    >
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      {/* ══ 4. MEMBERSHIP ═════════════════════════════════════════════════════ */}
      <section className="section-space section-rule">
        <PageContainer>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Latest media coverage"
              title="TAAG's newest publication record appears first, followed by featured public statements, meetings, and trade positions."
              description="The homepage automatically prioritizes the latest dated publication from the media archive, then keeps the remaining featured dossiers available for context."
            />
            <Link
              href="/media-coverage"
              className="btn-secondary shrink-0 inline-flex items-center gap-2"
            >
              Review Media Archive <ArrowRightIcon />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 xl:grid-cols-3">
            {featuredMediaTopics.map((topic, index) => (
              <MediaCoverageFeatureCard
                key={topic.slug}
                topic={topic}
                accent={index === 0}
                priority={index < 2}
                ctaLabel="Review documented coverage"
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <AboutTaagBrief />

      <section className="section-space section-rule">
        <PageContainer>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Membership overview"
              title="Membership routes are organised so agencies can take the correct step without delay."
              description="Use the membership section to prepare an agency record, verify published standing, submit a new application, or review fee guidance before contacting the Secretariat."
            />
            <Link href="/membership" className="btn-secondary shrink-0 inline-flex items-center gap-2">
              Review Membership Routes <ArrowRightIcon />
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {membershipDetails.map((detail, index) => (
              <ServiceCard
                key={detail.slug}
                eyebrow="Membership Route"
                title={detail.navLabel}
                description={
                  membershipCardDescriptions[detail.slug] ?? detail.shortDescription
                }
                href={detail.href}
                tone={index % 2 === 0 ? "green" : "neutral"}
                ctaLabel="Open membership route"
              />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* ══ 5. SERVICES ══════════════════════════════════════════════════════ */}
      <section className="section-space section-rule">
        <PageContainer>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Services overview"
              title="TAAG services are published as defined institutional routes."
              description="Each route explains the purpose of the service, the records normally required, the process followed by the Secretariat, and the limits of association involvement."
            />
            <Link href="/services" className="btn-secondary shrink-0 inline-flex items-center gap-2">
              Review Service Routes <ArrowRightIcon />
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {serviceDetails.map((detail, index) => (
              <ServiceCard
                key={detail.slug}
                eyebrow="Service Desk"
                title={detail.navLabel}
                description={serviceCardDescriptions[detail.slug] ?? detail.shortDescription}
                href={detail.href}
                tone={index % 3 === 0 ? "blue" : "neutral"}
                ctaLabel="Open service route"
              />
            ))}
          </div>
        </PageContainer>
      </section>

      {/* ══ 6. COMPLAINT ═════════════════════════════════════════════════════ */}
      <section className="section-space section-rule">
        <PageContainer>
          <ComplaintAwarenessPanel />

          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]">

            {/* Guidance card */}
            <article className="relative overflow-hidden rounded-[2rem] border border-brand-blue/14 bg-brand-blue-deep p-8 text-white sm:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full bg-brand-green/14 blur-[70px]" />
              <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-32 w-32 rounded-full bg-brand-blue/40 blur-[44px]" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-3.5 py-1.5">
                  <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <p className="text-[0.67rem] font-bold tracking-[0.22em] text-emerald-300 uppercase">Complaint guidance</p>
                </div>
                <h2 className="mt-6 text-balance font-display text-[1.9rem] font-bold leading-[1.06] tracking-[-0.022em] text-white sm:text-[2.3rem]">
                  Complaint handling starts with a clear record of what happened.
                </h2>
                <p className="mt-5 max-w-xl text-[1.02rem] leading-[1.88] text-slate-300">
                  TAAG encourages complainants and agencies to present the facts,
                  the timeline, and the supporting record in one documented file
                  so the matter can be reviewed responsibly.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={complaintRoute?.href ?? "/services/customer-complain"}
                    className="btn-primary inline-flex items-center gap-2"
                  >
                    Review Complaint Route <ArrowRightIcon />
                  </Link>
                  <Link href="/contact" className="btn-quiet inline-flex items-center gap-2">
                    Contact the Secretariat
                  </Link>
                </div>
              </div>
            </article>

            {/* Checklist card */}
            <article className="relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white p-8 shadow-sm sm:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-brand-soft-blue/60 blur-[50px]" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-blue/12 bg-slate-50 px-3.5 py-1.5">
                  <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-blue/50" />
                  <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-blue uppercase">Before submitting a complaint</p>
                </div>
                <ul className="mt-7 space-y-2.5" role="list">
                  {complaintChecklist.map((item, i) => (
                    <li
                      key={item}
                      className="flex items-start gap-4 rounded-[1.2rem] border border-brand-blue/8 bg-slate-50/80 px-5 py-4"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-blue-deep text-[0.68rem] font-bold text-white"
                      >
                        {i + 1}
                      </span>
                      <p className="text-[0.93rem] leading-[1.78] text-slate-700">{item}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

          </div>
        </PageContainer>
      </section>

      {/* ══ 7. GOVERNANCE / ELECTIONS ════════════════════════════════════════ */}
      <section className="section-space section-rule">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">

            {/* Left */}
            <div className="space-y-8">
              <SectionHeading
                eyebrow="Elections"
                title="TAAG elections follow a documented governance sequence."
                description="The association presents elections through notices, scrutiny, polling, and office transition so members can follow the process clearly."
              />
              <Link href="/elections" className="btn-secondary inline-flex items-center gap-2">
                View Elections Information <ArrowRightIcon />
              </Link>
            </div>

            {/* Right — steps */}
            <div className="space-y-3">
              {governanceSteps.map((step, index) => (
                <article
                  key={step.title}
                  className={
                    index === 1
                      ? "relative overflow-hidden rounded-[1.75rem] border border-brand-blue/14 bg-brand-blue-deep p-6 text-white"
                      : "flex items-start gap-5 rounded-[1.75rem] border border-brand-blue/8 bg-white p-6 shadow-sm"
                  }
                >
                  {index === 1 ? (
                    <>
                      <div aria-hidden="true" className="pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full bg-brand-green/18 blur-[36px]" />
                      <div className="relative flex items-start gap-5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/16 bg-white/10 text-sm font-bold text-white">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-display text-[1.25rem] font-bold leading-[1.12] tracking-[-0.018em] text-white">
                            {step.title}
                          </h3>
                          <p className="mt-2.5 text-[0.9rem] leading-[1.78] text-slate-300">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue text-sm font-bold text-white">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-display text-[1.25rem] font-bold leading-[1.12] tracking-[-0.018em] text-brand-blue-deep">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-[0.9rem] leading-[1.78] text-slate-600">
                          {step.description}
                        </p>
                      </div>
                    </>
                  )}
                </article>
              ))}
            </div>

          </div>
        </PageContainer>
      </section>

      {/* ══ 8. CONTACT PREVIEW ═══════════════════════════════════════════════ */}
      <section className="section-space section-rule">
        <PageContainer>
          {/* Header row */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Secretariat contact"
              title="The Secretariat can respond more effectively when the request is complete and clearly routed."
              description="TAAG encourages written contact with the correct category, responsible person, and supporting references so the matter can be reviewed with less delay."
            />
            <Link href="/contact" className="btn-secondary shrink-0 inline-flex items-center gap-2">
              Review Contact Information <ArrowRightIcon />
            </Link>
          </div>

          {/* Contact blocks */}
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {contactBlocks.map((block, index) => (
              <ContactInfoBlock
                key={block.label}
                label={block.label}
                title={block.title}
                description={block.description}
                tone={index === 1 ? "soft" : "default"}
              />
            ))}
          </div>

          {/* Essentials strip */}
          <div className="mt-6 relative overflow-hidden rounded-[1.75rem] border border-brand-blue/14 bg-brand-blue-deep p-7 sm:p-8">
            <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full bg-brand-green/12 blur-[70px]" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-8 left-4 h-32 w-32 rounded-full bg-brand-blue/40 blur-[44px]" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-3.5 py-1.5">
                <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <p className="text-[0.67rem] font-bold tracking-[0.22em] text-emerald-300 uppercase">Contact essentials</p>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {[...contactChecklist, ...contactPreviewPoints].slice(0, 4).map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.1rem] border border-white/10 bg-white/7 px-4 py-4 text-[0.9rem] leading-[1.75] text-slate-200"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* ══ 9. CTA ═══════════════════════════════════════════════════════════ */}
      <CTASection
        eyebrow="Membership and coordination"
        title="Use the appropriate TAAG route before sending a membership file, service request, or official enquiry."
        description="The website separates applications, verification, services, media record, and Secretariat contact so visitors can proceed through the correct channel."
        actions={[
          { href: "/membership/apply-online", label: "Start Membership Application" },
          { href: "/contact", label: "View Secretariat Contact", variant: "quiet" },
        ]}
      />
    </main>
  );
}

function TrustBadgeCard({
  item,
  accent,
}: {
  item: { title: string; description: string };
  accent: boolean;
}) {
  const Icon = siteIcons[getTrustBadgeIcon(item.title)];

  return (
    <article
      className={
        accent
          ? "group relative overflow-hidden rounded-2xl border border-brand-blue/14 bg-brand-blue-deep p-5 text-white transition-shadow duration-200 hover:shadow-md"
          : "group relative overflow-hidden rounded-2xl border border-brand-blue/8 bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md"
      }
    >
      {accent && (
        <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-brand-green/20 blur-[28px]" />
      )}
      <div className="relative">
        <div className="flex items-center gap-3">
          <div
            className={
              accent
                ? "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-white/10 text-emerald-300"
                : "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-blue/10 bg-brand-soft-blue/50 text-brand-blue"
            }
          >
            <Icon />
          </div>
          <p
            className={
              accent
                ? "text-[0.66rem] font-bold tracking-[0.2em] text-emerald-300 uppercase"
                : "text-[0.66rem] font-bold tracking-[0.2em] text-brand-green uppercase"
            }
          >
            {item.title}
          </p>
        </div>
        <p
          className={
            accent
              ? "mt-3.5 text-[0.86rem] leading-[1.72] text-white/75"
              : "mt-3.5 text-[0.86rem] leading-[1.72] text-slate-600"
          }
        >
          {item.description}
        </p>
      </div>
    </article>
  );
}
