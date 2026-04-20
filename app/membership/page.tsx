import type { Metadata } from "next";
import Link from "next/link";
import { AboutTaagBrief } from "@/components/about-taag-brief";
import { BriefSummaryBlock } from "@/components/brief-summary-block";
import { ContactInfoBlock } from "@/components/contact-info-block";
import { QuestionAnswerGrid } from "@/components/question-answer-grid";
import { StructuredData } from "@/components/seo/structured-data";
import { CTASection } from "@/components/cta-section";
import { FaqList } from "@/components/faq-list";
import { MilestoneTimeline } from "@/components/milestone-timeline";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { getWebPageSchema } from "@/lib/seo";
import { buildMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";
import { pageGeoQuestions, pageGeoSummaries } from "@/lib/geo-content";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import {
  membershipBenefits,
  membershipDetails,
  membershipEligibilityProfiles,
  membershipFaqs,
  membershipReadinessChecklist,
  membershipSectionHighlights,
  membershipSectionPanel,
  membershipWhyJoin,
} from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "Travel Agency Membership Gujranwala",
  description:
    "Explore TAAG membership guidance for travel agencies in Gujranwala, including benefits, eligibility, application routes, verification, and fee structure information.",
  path: "/membership",
  keywords: [
    "travel agency membership gujranwala",
    "taag membership",
    "travel agency verification gujranwala",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Membership", path: "/membership" },
];

export default function MembershipPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        data={[
          getBreadcrumbSchema(breadcrumbs),
          getFaqSchema(membershipFaqs),
          getWebPageSchema({
            path: "/membership",
            title: "Travel Agency Membership Gujranwala",
            description:
              "TAAG membership guidance for travel agencies in Gujranwala, including application, verification, and fee guidance.",
            type: "CollectionPage",
          }),
        ]}
      />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Membership"
        title="TAAG membership gives travel agencies a formal route into association standing."
        description="The membership section explains why membership matters, who should apply, and which page to use for member information, verification, online application, or fee guidance."
        highlights={membershipSectionHighlights}
        actions={[
          { href: "/membership/apply-online", label: "Apply Online" },
          {
            href: "/contact",
            label: "Request Guidance",
            variant: "secondary",
          },
        ]}
        panelEyebrow={membershipSectionPanel.eyebrow}
        panelTitle="Four clear routes keep membership matters orderly."
        panelDescription="The TAAG membership hub reduces confusion by giving each stage of the membership process its own route."
        panelImageAlt="TAAG emblem representing the membership section"
      />

      <BriefSummaryBlock
        eyebrow={pageGeoSummaries.membership.eyebrow}
        title={pageGeoSummaries.membership.title}
        summary={pageGeoSummaries.membership.summary}
        points={pageGeoSummaries.membership.points}
      />

      <QuestionAnswerGrid
        eyebrow="Quick answers"
        title="Questions agencies ask before starting membership"
        description="These short answers explain who should use the membership section, how the routes are organised, and what helps a file move more smoothly."
        items={pageGeoQuestions.membership}
      />

      <section className="section-space">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHeading
              eyebrow="Why become a member"
              title="Membership strengthens an agency's institutional standing within the local travel trade."
              description="For travel agencies, membership matters when it clarifies access to association routes, strengthens standing, and encourages disciplined documentation and communication."
            />
            <MilestoneTimeline items={membershipWhyJoin} />
          </div>
        </PageContainer>
      </section>

      <AboutTaagBrief />

      <section className="section-space section-rule">
        <PageContainer>
          <SectionHeading
            eyebrow="Membership benefits"
            title="TAAG membership delivers practical value through standing, access, and continuity."
            description="TAAG membership is best understood through practical benefits: clearer standing, more orderly access to association routes, stronger communication, and better continuity in member-facing matters."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {membershipBenefits.map((item, index) => (
              <ContactInfoBlock
                key={item.title}
                label={item.label}
                title={item.title}
                description={item.description}
                tone={
                  index === 1 ? "soft" : index === 3 ? "dark" : "default"
                }
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
            <article className="surface-card-dark relative overflow-hidden p-8 sm:p-10">
              <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-brand-green/15 blur-3xl" />
              <div className="relative">
                <p className="text-sm font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                  Eligibility and readiness
                </p>
                <h2 className="mt-5 text-balance font-display text-4xl leading-none font-semibold text-white sm:text-5xl">
                  Membership review works best when the applicant presents a documented file.
                </h2>
                <p className="mt-5 text-base leading-8 text-slate-200">
                  TAAG membership should be approached by agencies that can
                  present a clear business profile, identifiable management, and
                  supporting records in a sequence the Secretariat can review
                  responsibly.
                </p>
                <ul className="mt-8 grid gap-3">
                  {membershipReadinessChecklist.map((item) => (
                    <li
                      key={item}
                      className="rounded-[1rem] border border-white/10 bg-white/6 px-4 py-3 text-sm leading-6 text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <div className="grid gap-5">
              {membershipEligibilityProfiles.map((item, index) => (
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

      <section className="section-space section-rule">
        <PageContainer>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Membership routes"
              title="Choose the route that matches the membership matter."
              description="Each child page carries a distinct responsibility, allowing applicants and existing members to move directly into the correct route."
            />
            <Link href="/contact" className="btn-secondary">
              Contact Secretariat
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {membershipDetails.map((detail, index) => (
              <ServiceCard
                key={detail.slug}
                eyebrow="Membership Route"
                title={detail.navLabel}
                description={detail.shortDescription}
                href={detail.href}
                tone={index % 2 === 0 ? "green" : "blue"}
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <article className="surface-card-soft p-8 sm:p-10">
              <p className="site-tag">Membership FAQ</p>
              <h2 className="mt-6 text-balance font-display text-4xl leading-none font-semibold text-brand-blue-deep sm:text-5xl">
                Common membership questions are answered here in direct, formal language.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-700">
                The FAQ section helps agencies understand what the website can
                explain immediately and when it is better to rely on official
                circulars, membership records, or Secretariat guidance.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/membership/apply-online" className="btn-primary">
                  Apply Online
                </Link>
                <Link href="/membership/members-form" className="btn-secondary">
                  Members Form
                </Link>
              </div>
            </article>

            <FaqList items={membershipFaqs} />
          </div>
        </PageContainer>
      </section>

      <CTASection
        eyebrow="Membership support"
        title="Begin with the correct TAAG membership route and keep the file orderly from the start."
        description="Whether the matter is a first application, a standing check, or fee-category guidance, the membership section leads agencies toward the right page before they contact the Secretariat."
        actions={[
          { href: "/membership/apply-online", label: "Apply Online" },
          { href: "/contact", label: "Contact Secretariat", variant: "quiet" },
        ]}
      />
    </main>
  );
}
