import type { Metadata } from "next";
import { BriefSummaryBlock } from "@/components/brief-summary-block";
import { StructuredData } from "@/components/seo/structured-data";
import { ContactInfoBlock } from "@/components/contact-info-block";
import { CTASection } from "@/components/cta-section";
import { ElectionDatesBlock } from "@/components/election-dates-block";
import { MilestoneTimeline } from "@/components/milestone-timeline";
import { NoticeCard } from "@/components/notice-card";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { QuestionAnswerGrid } from "@/components/question-answer-grid";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { SectionHeading } from "@/components/section-heading";
import { pageGeoQuestions, pageGeoSummaries } from "@/lib/geo-content";
import {
  electionArchiveCards,
  electionImportantDates,
  electionNoticeCards,
  electionParticipationProfiles,
  electionsOverviewPoints,
  governanceGuidance,
  governanceSteps,
} from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "TAAG Elections and Governance",
  description:
    "Review TAAG election guidance, governance procedures, notices, important dates, and Secretariat contact direction for association elections in Gujranwala.",
  path: "/elections",
  keywords: [
    "taag elections",
    "travel agencies association gujranwala elections",
    "association governance gujranwala",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Elections", path: "/elections" },
];

export default function ElectionsPage() {
  const governanceTimeline = governanceSteps.map((step, index) => ({
    label: `0${index + 1}`,
    title: step.title,
    description: step.description,
  }));

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        data={[
          getBreadcrumbSchema(breadcrumbs),
          getWebPageSchema({
            path: "/elections",
            title: "TAAG Elections and Governance",
            description:
              "TAAG election guidance, governance information, notices, and important dates.",
            type: "CollectionPage",
          }),
        ]}
      />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Elections"
        title="Election information presented with clarity and institutional neutrality."
        description="The TAAG elections page explains framework, participation requirements, notice handling, and schedule publication in a formal and neutral manner."
        highlights={[
          "Election process and framework",
          "Eligibility and participation guidance",
          "Notice and archive-ready structures",
        ]}
        actions={[
          { href: "/contact", label: "Election Queries" },
          { href: "/about", label: "About TAAG", variant: "secondary" },
        ]}
        panelEyebrow="Governance principle"
        panelTitle="Election communication should support confidence, not confusion."
        panelDescription="This page holds official notices, date blocks, participation guidance, and archive summaries without relying on informal messaging or overstated commentary."
      />

      <BriefSummaryBlock
        eyebrow={pageGeoSummaries.elections.eyebrow}
        title={pageGeoSummaries.elections.title}
        summary={pageGeoSummaries.elections.summary}
        points={pageGeoSummaries.elections.points}
      />

      <QuestionAnswerGrid
        eyebrow="Quick answers"
        title="Core questions about TAAG elections"
        description="These short answers explain what this page covers, how notices should be read, and who should use the elections section."
        items={pageGeoQuestions.elections}
      />

      <section className="section-space">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <SectionHeading
              eyebrow="Elections overview"
              title="The elections page explains the governance process before live dates are issued."
              description="TAAG uses this page to present the governance framework, identify where official notices belong, and publish circulars, schedule updates, and certified summaries when available."
            />

            <div className="grid gap-4 md:grid-cols-3">
              {electionsOverviewPoints.map((item, index) => (
                <article
                  key={item.title}
                  className={
                    index === 1
                      ? "surface-card-blue p-6"
                      : index === 2
                        ? "surface-card-soft p-6"
                        : "surface-card p-6"
                  }
                >
                  <p className="text-sm font-semibold tracking-[0.18em] text-brand-green uppercase">
                    {item.title}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-slate-700">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <SectionHeading
            eyebrow="Election framework"
            title="The election process moves through a defined and documented sequence."
            description="Notice, nomination, scrutiny, polling, result communication, and office transition should be presented as one continuous framework rather than as disconnected announcements."
          />

          <div className="mt-12">
            <MilestoneTimeline items={governanceTimeline} />
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr]">
            <div>
              <SectionHeading
                eyebrow="Eligibility and participation"
                title="Participation is guided by standing, notices, and documented compliance."
                description="Members should rely on official election notices, eligibility instructions, and scrutiny requirements rather than assumptions or informal lists."
              />

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                {electionParticipationProfiles.map((item, index) => (
                  <article
                    key={item.title}
                    className={
                      index === 0
                        ? "surface-card-soft p-6"
                        : "surface-card p-6"
                    }
                  >
                    <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
                      {item.label}
                    </p>
                    <h3 className="mt-4 font-display text-3xl leading-none font-semibold text-brand-blue-deep">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-7 text-slate-700">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <article className="surface-card-dark p-8 sm:p-10">
              <p className="text-sm font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                Participation notes
              </p>
              <ul className="mt-6 grid gap-3">
                {governanceGuidance.map((item) => (
                  <li
                    key={item}
                    className="rounded-[1rem] border border-white/10 bg-white/6 px-4 py-4 text-sm leading-7 text-slate-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <ElectionDatesBlock items={electionImportantDates} />
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <SectionHeading
            eyebrow="Notices and announcements"
            title="This notice section will carry circulars, schedule updates, and polling guidance."
            description="No live election notice is being issued here at present. When official material is released, it will be published in this section in a clear and dated format."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {electionNoticeCards.map((item, index) => (
              <NoticeCard
                key={item.title}
                item={item}
                tone={index === 2 ? "dark" : index === 1 ? "soft" : "default"}
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <SectionHeading
            eyebrow="Election archive"
            title="The archive section can hold certified summaries, notices, and result references."
            description="Historical election material will be inserted here once formally compiled and approved for publication."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {electionArchiveCards.map((item, index) => (
              <NoticeCard
                key={item.title}
                item={item}
                tone={index === 1 ? "soft" : "default"}
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <ContactInfoBlock
              label="Election queries"
              title="Election-related clarification should move through the Secretariat."
              description="Questions about notices, nominations, eligibility, scrutiny, polling arrangements, or official election communication should be directed through the Secretariat so replies remain documented and consistent."
              tone="dark"
              href="/contact"
              linkLabel="Contact Secretariat"
            />

            <article className="surface-card-blue p-8 sm:p-10">
              <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
                Query handling
              </p>
              <h2 className="mt-4 font-display text-4xl leading-none font-semibold text-brand-blue-deep">
                Keep election queries specific, written, and tied to the relevant notice.
              </h2>
              <ul className="mt-6 grid gap-3">
                {[
                  "Quote the circular, stage, or election notice that the query relates to.",
                  "Identify the member, agency, or nomination reference involved where relevant.",
                  "Use written communication for eligibility, scrutiny, or polling clarification so the record stays clear.",
                ].map((item) => (
                  <li
                    key={item}
                    className="rounded-[1rem] border border-brand-blue/10 bg-white/80 px-4 py-4 text-sm leading-7 text-slate-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </PageContainer>
      </section>

      <CTASection
        eyebrow="Governance support"
        title="Official election notices and dates will be published here with clarity and order."
        description="The Elections page provides the structure for schedule publication, notice updates, archive summaries, and election-related Secretariat communication."
        actions={[
          { href: "/contact", label: "Contact Secretariat" },
          { href: "/membership", label: "Membership", variant: "quiet" },
        ]}
      />
    </main>
  );
}
