import type { Metadata } from "next";
import { AboutTaagBrief } from "@/components/about-taag-brief";
import { BriefSummaryBlock } from "@/components/brief-summary-block";
import { QuestionAnswerGrid } from "@/components/question-answer-grid";
import { StructuredData } from "@/components/seo/structured-data";
import { CTASection } from "@/components/cta-section";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { pageGeoQuestions, pageGeoSummaries } from "@/lib/geo-content";
import {
  serviceDetails,
  serviceHandlingSteps,
  serviceSupportRoles,
} from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "TAAG Service Routes",
  description:
    "Browse TAAG service routes for visa recommendation letters, travel complaints in Gujranwala, airline coordination, workshops, dispute assistance, and registration guidance.",
  path: "/services",
  keywords: [
    "travel complaint gujranwala",
    "visa recommendation letter association",
    "travel agency services gujranwala",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export default function ServicesPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        data={[
          getBreadcrumbSchema(breadcrumbs),
          getWebPageSchema({
            path: "/services",
            title: "TAAG Service Routes",
            description:
              "TAAG service routes for complaints, recommendation support, workshops, airline liaison, dispute support, and registration guidance.",
            type: "CollectionPage",
          }),
        ]}
      />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Services"
        title="Service routes for member support and documented public dealing."
        description="TAAG's services section explains how the association handles recommendation support, complaint facilitation, workshops, airline coordination, dispute assistance, and registration guidance through documented and responsible handling."
        highlights={[
          "Recommendation support where appropriate",
          "Complaint facilitation through written records",
          "Industry coordination and guidance",
        ]}
        actions={[
          { href: "/services/customer-complain", label: "Open Complaint Desk" },
          { href: "/contact", label: "Contact Secretariat", variant: "secondary" },
        ]}
        panelEyebrow="TAAG support role"
        panelTitle="Facilitation, guidance, and coordination with clear limits."
        panelDescription="These service pages explain what TAAG can assist with, what documentation matters, and where careful association wording should stop short of legal or government authority claims."
      />

      <BriefSummaryBlock
        eyebrow={pageGeoSummaries.services.eyebrow}
        title={pageGeoSummaries.services.title}
        summary={pageGeoSummaries.services.summary}
        points={pageGeoSummaries.services.points}
      />

      <QuestionAnswerGrid
        eyebrow="Quick answers"
        title="Questions visitors ask before opening a service route"
        description="These short answers explain what the Services section covers, who should use it, and what authority TAAG does not claim."
        items={pageGeoQuestions.services}
      />

      <section className="section-space">
        <PageContainer>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Service routes"
              title="Six formal service routes for different travel-trade matters."
              description="Each card leads to a detailed page that explains purpose, eligibility, required records, process, limitations, and Secretariat contact direction."
            />
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {serviceDetails.map((detail) => (
              <ServiceCard
                key={detail.slug}
                eyebrow="Service Desk"
                title={detail.navLabel}
                description={detail.shortDescription}
                href={detail.href}
                tone={detail.accent}
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <AboutTaagBrief />

      <section className="section-space section-rule">
        <PageContainer>
          <SectionHeading
            eyebrow="Association role"
            title="TAAG supports services through facilitation, guidance, coordination, and recommendation where appropriate."
            description="The association may support a matter through facilitation, recommendation support, guidance, or coordination. These pages state that role clearly without overstating authority."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {serviceSupportRoles.map((item, index) => (
              <article
                key={item.title}
                className={
                  index === 1
                    ? "surface-card-blue p-7 sm:p-8"
                    : index === 2
                      ? "surface-card-soft p-7 sm:p-8"
                      : "surface-card p-7 sm:p-8"
                }
              >
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-green uppercase">
                  {item.label}
                </p>
                <h3 className="mt-4 font-display text-3xl leading-none font-semibold text-brand-blue-deep">
                  {item.title}
                </h3>
                <p className="mt-5 text-base leading-8 text-slate-700">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Handling sequence"
                title="Most service matters improve when they move through the same documented sequence."
                description="Before approaching the association, identify the route, prepare the facts clearly, and keep the file references in the same order in which they are described."
              />

              <div className="mt-10 grid gap-4">
                {serviceHandlingSteps.map((step, index) => (
                  <article
                    key={step.title}
                    className="surface-card relative overflow-hidden p-6 sm:grid sm:grid-cols-[auto_1fr] sm:items-start sm:gap-5"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-[1rem] bg-brand-blue text-sm font-bold text-white">
                      {index + 1}
                    </div>
                    <div className="mt-5 sm:mt-0">
                      <p className="text-sm font-semibold tracking-[0.18em] text-brand-green uppercase">
                        Step {step.label}
                      </p>
                      <h3 className="mt-3 font-display text-2xl leading-none font-semibold text-brand-blue-deep">
                        {step.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-slate-700">
                        {step.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <aside className="surface-card-dark relative overflow-hidden p-8 sm:p-10">
              <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-brand-green/18 blur-3xl" />
              <div className="relative">
                <p className="text-sm font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                  Responsible wording
                </p>
                <h2 className="mt-4 font-display text-4xl leading-none font-semibold text-white">
                  Clear service language protects TAAG&apos;s institutional credibility.
                </h2>
                <p className="mt-5 text-base leading-8 text-slate-200">
                  TAAG&apos;s service pages should use careful terms such as
                  facilitation, guidance, coordination, recommendation support,
                  and industry assistance. That language helps the public
                  understand the association&apos;s value without implying powers
                  that belong elsewhere.
                </p>

                <ul className="mt-8 grid gap-3">
                  {[
                    "Describe the association's role carefully and factually.",
                    "Tie requests to documents, chronology, and file references.",
                    "Direct uncertain users to the Secretariat instead of making assumptions online.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="rounded-[1rem] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </PageContainer>
      </section>

      <CTASection
        eyebrow="Service coordination"
        title="Open the service page that matches the issue, then prepare the file carefully."
        description="Whether the matter concerns recommendation support, a customer complaint, airline coordination, trade clarification, or registration guidance, TAAG's service pages are intended to keep the first approach orderly and easier to review."
        actions={[
          { href: "/contact", label: "Contact Secretariat" },
          { href: "/services/visa-recommendation-letter", label: "Start With A Service Route", variant: "quiet" },
        ]}
      />
    </main>
  );
}
