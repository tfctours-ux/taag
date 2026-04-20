import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BriefSummaryBlock } from "@/components/brief-summary-block";
import { ContactInfoBlock } from "@/components/contact-info-block";
import { QuestionAnswerGrid } from "@/components/question-answer-grid";
import { StructuredData } from "@/components/seo/structured-data";
import { CTASection } from "@/components/cta-section";
import { FaqList } from "@/components/faq-list";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { ProcessTimeline } from "@/components/process-timeline";
import { ComplaintAwarenessPanel } from "@/components/complaint-awareness-panel";
import { StructuredForm } from "@/components/structured-form";
import {
  buildMetadata,
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
  getWebPageSchema,
} from "@/lib/seo";
import { taagComplaintSupportImage } from "@/lib/taag-visuals";
import { serviceGeoContent } from "@/lib/geo-content";
import type { ServiceAccent } from "@/lib/site-content";
import {
  complaintDisclaimerPoints,
  complaintFairDealingStatement,
  complaintTimelineSteps,
  getServiceDetail,
  serviceDetails,
} from "@/lib/site-content";

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

const accentPresentation: Record<
  ServiceAccent,
  {
    overviewCard: string;
    processCard: string;
    audienceCard: string;
    scopeItem: string;
    importantNotesCard: string;
    noteTone: "default" | "soft" | "dark";
    processBadge: string;
    ctaTone: "dark" | "soft";
  }
> = {
  blue: {
    overviewCard: "surface-card-blue p-7 sm:p-8",
    processCard: "surface-card p-7 sm:p-8",
    audienceCard:
      "rounded-[1.25rem] border border-brand-blue/10 bg-white/85 p-5 sm:p-6",
    scopeItem:
      "rounded-[1rem] border border-brand-blue/12 bg-brand-soft-blue/55 px-4 py-3 text-sm leading-6 text-slate-700",
    importantNotesCard: "surface-card-dark p-7 sm:p-8",
    noteTone: "default",
    processBadge: "bg-brand-blue text-white",
    ctaTone: "dark",
  },
  green: {
    overviewCard: "surface-card-soft p-7 sm:p-8",
    processCard: "surface-card-blue p-7 sm:p-8",
    audienceCard:
      "rounded-[1.25rem] border border-brand-green/12 bg-brand-soft/70 p-5 sm:p-6",
    scopeItem:
      "rounded-[1rem] border border-brand-green/12 bg-white/85 px-4 py-3 text-sm leading-6 text-slate-700",
    importantNotesCard: "surface-card p-7 sm:p-8",
    noteTone: "soft",
    processBadge: "bg-brand-green text-white",
    ctaTone: "soft",
  },
  neutral: {
    overviewCard: "surface-card p-7 sm:p-8",
    processCard: "surface-card-blue p-7 sm:p-8",
    audienceCard:
      "rounded-[1.25rem] border border-brand-blue/10 bg-slate-50/85 p-5 sm:p-6",
    scopeItem:
      "rounded-[1rem] border border-brand-blue/10 bg-white/85 px-4 py-3 text-sm leading-6 text-slate-700",
    importantNotesCard: "surface-card-dark p-7 sm:p-8",
    noteTone: "soft",
    processBadge: "bg-brand-blue-deep text-white",
    ctaTone: "dark",
  },
};

export async function generateStaticParams() {
  return serviceDetails.map((detail) => ({ slug: detail.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const detail = getServiceDetail(slug);

  if (!detail) {
    return {
      title: "Services",
    };
  }

  return buildMetadata({
    title: detail.navLabel,
    description: detail.heroDescription,
    path: detail.href,
    keywords: [
      "travel services gujranwala",
      detail.slug === "customer-complain"
        ? "travel complaint gujranwala"
        : detail.slug === "visa-recommendation-letter"
          ? "visa recommendation letter association"
          : `taag ${detail.navLabel.toLowerCase()}`,
      "travel agencies association gujranwala",
    ],
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const detail = getServiceDetail(slug);

  if (!detail) {
    notFound();
  }

  const otherRoutes = serviceDetails.filter((item) => item.slug !== detail.slug);
  const geo = serviceGeoContent[detail.slug];
  const accent = accentPresentation[detail.accent];
  const heroPrimaryAction =
    detail.slug === "customer-complain"
      ? { href: "#service-form", label: "Submit Complaint Summary" }
      : { href: "/services", label: "Services Overview" };
  const ctaContent =
    detail.slug === "customer-complain"
      ? {
          tone: "soft" as const,
          title:
            "Need help with complaint submission or want to speak to the Secretariat?",
          description:
            "If the complaint needs clarification before submission, or if a document or case reference is incomplete, contact the Secretariat so the matter can be routed more responsibly.",
          actions: [
            { href: "#service-form", label: "Prepare Complaint Summary" },
            {
              href: "/contact",
              label: "Contact Secretariat",
              variant: "secondary" as const,
            },
          ],
        }
      : detail.slug === "travel-agency-registration-process"
        ? {
            tone: "soft" as const,
            actions: [
              { href: "/membership/apply-online", label: "Open Membership Application" },
              {
                href: "/contact",
                label: "Contact For Guidance",
                variant: "secondary" as const,
              },
            ],
          }
        : {
            tone: accent.ctaTone,
            actions: [
              { href: "/contact", label: "Contact Secretariat" },
              {
                href: "/services",
                label: "Back to Services",
                variant:
                  accent.ctaTone === "soft"
                    ? ("secondary" as const)
                    : ("quiet" as const),
              },
            ],
          };

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: detail.navLabel, path: detail.href },
          ]),
          getFaqSchema(detail.faqs),
          getWebPageSchema({
            path: detail.href,
            title: detail.title,
            description: geo.summary,
          }),
          getServiceSchema({
            path: detail.href,
            name: detail.title,
            description: geo.purpose,
            serviceType: detail.navLabel,
            audience: detail.audience.map((item) => item.title),
          }),
        ]}
      />
      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: detail.navLabel, path: detail.href },
        ]}
        eyebrow={detail.kicker}
        title={detail.title}
        description={detail.heroDescription}
        highlights={detail.highlights}
        actions={[
          heroPrimaryAction,
          { href: "/contact", label: "Contact Secretariat", variant: "secondary" },
        ]}
        panelEyebrow="TAAG support role"
        panelTitle={detail.supportRoleTitle}
        panelDescription={detail.supportRoleDescription}
        panelImageSrc={
          detail.slug === "customer-complain"
            ? taagComplaintSupportImage.src
            : undefined
        }
        panelImageAlt={
          detail.slug === "customer-complain"
            ? taagComplaintSupportImage.alt
            : undefined
        }
      />

      <BriefSummaryBlock
        eyebrow="Service summary"
        title={`${detail.navLabel} at a glance`}
        summary={geo.summary}
        points={[
          geo.purpose,
          `Eligibility: ${geo.eligibility[0]}`,
          `Main limitation: ${geo.limitations[0]}`,
        ]}
      />

      <QuestionAnswerGrid
        eyebrow="Quick answers"
        title={`Quick answers about ${detail.navLabel.toLowerCase()}`}
        description="These short answers explain who this service is for, what to prepare, and what TAAG can and cannot do."
        items={geo.quickAnswers}
      />

      <section className="section-space">
        <PageContainer>
          <div className="grid gap-8 xl:grid-cols-[1.08fr_0.92fr]">
            <div className="space-y-8">
              <article className={accent.overviewCard}>
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-green uppercase">
                  Purpose of this service
                </p>
                <p className="mt-5 text-base leading-8 text-slate-700">
                  {geo.purpose}
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {detail.overview}
                </p>
              </article>

              {detail.slug === "customer-complain" ? (
                <article className="surface-card-dark relative overflow-hidden p-7 sm:p-8">
                  <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-brand-green/18 blur-3xl" />
                  <div className="relative">
                    <p className="text-sm font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                      Fair dealing statement
                    </p>
                    <h2 className="mt-4 font-display text-4xl leading-none font-semibold text-white">
                      TAAG encourages fair dealing and responsible complaint handling.
                    </h2>
                    <p className="mt-5 text-base leading-8 text-slate-200">
                      {complaintFairDealingStatement}
                    </p>
                  </div>
                </article>
              ) : null}

              {detail.slug === "customer-complain" ? (
                <ComplaintAwarenessPanel />
              ) : null}

              <article className="surface-card p-7 sm:p-8">
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
                  Who should use this service
                </p>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {detail.audience.map((item) => (
                    <article key={item.title} className={accent.audienceCard}>
                      <h3 className="font-display text-2xl leading-none font-semibold text-brand-blue-deep">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-slate-700">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              </article>

              <article className="surface-card-soft p-7 sm:p-8">
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-green uppercase">
                  Eligibility
                </p>
                <ul className="mt-5 grid gap-3">
                  {geo.eligibility.map((item) => (
                    <li
                      key={item}
                      className="rounded-[1rem] border border-brand-green/12 bg-white/85 px-4 py-4 text-sm leading-7 text-slate-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              {detail.slug === "customer-complain" ? (
                <ProcessTimeline
                  eyebrow="How the process works"
                  title="Complaint handling timeline"
                  description="The complaint route is intended to move through a calm, review-oriented sequence so the matter can be understood before any further follow-up is attempted."
                  steps={complaintTimelineSteps}
                  tone="green"
                />
              ) : (
                <article className={accent.processCard}>
                  <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
                    How the process works
                  </p>
                  <ol className="mt-6 grid gap-4">
                    {detail.process.map((step, index) => (
                      <li
                        key={step}
                        className="rounded-[1.2rem] border border-brand-blue/10 bg-white/80 p-4"
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.9rem] text-sm font-bold ${accent.processBadge}`}
                          >
                            {index + 1}
                          </div>
                          <p className="text-sm leading-7 text-slate-700">{step}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </article>
              )}

              <article className="surface-card p-7 sm:p-8">
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-green uppercase">
                  Scope of this service
                </p>
                <ul className="mt-5 grid gap-3">
                  {detail.scope.map((item) => (
                    <li key={item} className={accent.scopeItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              {detail.form ? (
                <div id="service-form">
                  <StructuredForm config={detail.form} />
                </div>
              ) : null}

              <article className="surface-card p-7 sm:p-8">
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
                  Frequently asked questions
                </p>
                <div className="mt-6">
                  <FaqList items={detail.faqs} />
                </div>
              </article>

              {detail.slug === "customer-complain" ? (
                <article className="surface-card-blue p-7 sm:p-8">
                  <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
                    Important disclaimer
                  </p>
                  <h2 className="mt-4 font-display text-4xl leading-none font-semibold text-brand-blue-deep">
                    Complaint review remains limited to TAAG&apos;s proper scope.
                  </h2>
                  <ul className="mt-6 grid gap-3">
                    {complaintDisclaimerPoints.map((item) => (
                      <li
                        key={item}
                        className="rounded-[1rem] border border-brand-blue/10 bg-white/80 px-4 py-4 text-sm leading-7 text-slate-700"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ) : null}
            </div>

            <aside className="space-y-6">
              <ContactInfoBlock
                label={detail.noteTitle}
                title="Important note"
                description={detail.note}
                tone={accent.noteTone}
                href={detail.slug === "customer-complain" ? "/contact" : undefined}
                linkLabel={
                  detail.slug === "customer-complain"
                    ? "Contact The Secretariat"
                    : undefined
                }
              />

              <article className="surface-card p-7">
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
                  Documents required
                </p>
                <ul className="mt-5 grid gap-3">
                  {detail.requestRequirements.map((item) => (
                    <li
                      key={item}
                      className="rounded-[1rem] border border-brand-blue/10 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              <article className="surface-card-blue p-7 sm:p-8">
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
                  Limitations
                </p>
                <ul className="mt-5 grid gap-3">
                  {geo.limitations.map((item) => (
                    <li
                      key={item}
                      className="rounded-[1rem] border border-brand-blue/10 bg-white/80 px-4 py-4 text-sm leading-7 text-slate-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              <article className={accent.importantNotesCard}>
                <p className="text-sm font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                  Important notes
                </p>
                <ul className="mt-5 grid gap-3">
                  {detail.importantNotes.map((item) => (
                    <li
                      key={item}
                      className="rounded-[1rem] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              <article className="surface-card-dark p-7">
                <p className="text-sm font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                  Other service routes
                </p>
                <div className="mt-5 grid gap-3">
                  {otherRoutes.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-[1rem] border border-white/10 bg-white/6 px-4 py-3 text-sm leading-6 text-slate-200 transition hover:bg-white/10"
                    >
                      {item.navLabel}
                    </Link>
                  ))}
                </div>
              </article>
            </aside>
          </div>
        </PageContainer>
      </section>

      <CTASection
        eyebrow="Service coordination"
        title={
          ctaContent.title ??
          `Need further help with ${detail.navLabel.toLowerCase()}?`
        }
        description={
          ctaContent.description ??
          "If the matter needs clarification, supporting references, or a more formal Secretariat response, continue through the correct service route and keep the file documented from the start."
        }
        actions={ctaContent.actions}
        tone={ctaContent.tone}
      />
    </main>
  );
}
