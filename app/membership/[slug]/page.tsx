import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BriefSummaryBlock } from "@/components/brief-summary-block";
import { ContactInfoBlock } from "@/components/contact-info-block";
import { QuestionAnswerGrid } from "@/components/question-answer-grid";
import { StructuredData } from "@/components/seo/structured-data";
import { CTASection } from "@/components/cta-section";
import { FeeStructurePanel } from "@/components/fee-structure-panel";
import { MemberVerificationModule } from "@/components/member-verification-module";
import { OnlineApplicationForm } from "@/components/online-application-form";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { StructuredForm } from "@/components/structured-form";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { membershipRouteGeoContent } from "@/lib/geo-content";
import {
  findVerificationMatches,
  getMembershipDetail,
  hasVerificationQuery,
  membershipDetails,
  membershipVerificationPreviewRecords,
  membershipSectionPanel,
} from "@/lib/site-content";

type MembershipDetailPageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{
    agencyName?: string;
    membershipId?: string;
    phoneNumber?: string;
  }>;
};

export async function generateStaticParams() {
  return membershipDetails.map((detail) => ({ slug: detail.slug }));
}

export async function generateMetadata({
  params,
}: MembershipDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const detail = getMembershipDetail(slug);

  if (!detail) {
    return {
      title: "Membership",
    };
  }

  return buildMetadata({
    title: detail.navLabel,
    description: detail.heroDescription,
    path: detail.href,
    keywords: [
      "travel agency membership gujranwala",
      detail.slug === "members-verification"
        ? "travel agency verification gujranwala"
        : "taag membership guidance",
      detail.slug === "apply-online"
        ? "travel agency membership application gujranwala"
        : "taag membership route",
    ],
  });
}

export default async function MembershipDetailPage({
  params,
  searchParams,
}: MembershipDetailPageProps) {
  const { slug } = await params;
  const detail = getMembershipDetail(slug);
  const resolvedSearchParams = searchParams ? await searchParams : undefined;

  if (!detail) {
    notFound();
  }

  const geo = membershipRouteGeoContent[detail.slug];
  const otherRoutes = membershipDetails.filter((item) => item.slug !== detail.slug);
  const verificationQuery = {
    agencyName: resolvedSearchParams?.agencyName ?? "",
    membershipId: resolvedSearchParams?.membershipId ?? "",
    phoneNumber: resolvedSearchParams?.phoneNumber ?? "",
  };
  const verificationHasQuery = hasVerificationQuery(verificationQuery);
  const verificationRecords =
    detail.slug === "members-verification" && verificationHasQuery
      ? findVerificationMatches(
          membershipVerificationPreviewRecords,
          verificationQuery,
        )
      : membershipVerificationPreviewRecords;
  const verificationState =
    detail.slug !== "members-verification"
      ? "idle"
      : !verificationHasQuery
        ? "idle"
        : verificationRecords.length
          ? "results"
          : "none";
  const primaryHeroAction =
    detail.slug === "apply-online"
      ? { href: "#application-form", label: "Start Application" }
      : detail.slug === "fee-structure"
        ? { href: "/membership/apply-online", label: "Apply Online" }
        : { href: "/membership", label: "Membership Overview" };
  const ctaContent =
    detail.slug === "apply-online"
      ? {
          eyebrow: "Application support",
          title: "Need help before finalising the TAAG membership application?",
          description:
            "If any business detail, supporting document, or membership condition needs clarification, contact the Secretariat before you complete the formal file. Clear guidance at this stage helps avoid delay during scrutiny.",
          actions: [
            { href: "/contact", label: "Contact Secretariat" },
            {
              href: "/membership/members-form",
              label: "Open Members Form",
              variant: "quiet" as const,
            },
          ],
        }
      : detail.slug === "fee-structure"
        ? {
            eyebrow: "Membership payment support",
            title: "Ready to proceed with membership or need fee clarification?",
            description:
              "Use the online application route if your agency is preparing a new TAAG membership file, or contact the Secretariat if you need confirmation of the latest approved amount, payment method, or standing-related charge.",
            actions: [
              { href: "/membership/apply-online", label: "Apply Online" },
              {
                href: "/contact",
                label: "Contact for Clarification",
                variant: "secondary" as const,
              },
            ],
          }
      : {
          eyebrow: "Membership support",
          title:
            "Continue through the TAAG membership section with the route that matches the file.",
          description:
            "These pages help agencies prepare the right material before they approach the Secretariat, keeping membership handling clear, documented, and easier to follow.",
          actions: [
            { href: "/contact", label: "Contact Secretariat" },
            {
              href: "/membership",
              label: "Back to Membership",
              variant: "quiet" as const,
            },
          ],
        };

  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Membership", path: "/membership" },
            { name: detail.navLabel, path: detail.href },
          ]),
          getWebPageSchema({
            path: detail.href,
            title: detail.title,
            description: geo.summary,
          }),
        ]}
      />
      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Membership", path: "/membership" },
          { name: detail.navLabel, path: detail.href },
        ]}
        eyebrow={detail.kicker}
        title={detail.title}
        description={detail.heroDescription}
        highlights={detail.highlights}
        actions={[
          primaryHeroAction,
          { href: "/contact", label: "Contact Secretariat", variant: "secondary" },
        ]}
        panelEyebrow={membershipSectionPanel.eyebrow}
        panelTitle="This page is one route within the TAAG membership section."
        panelDescription="Use the membership overview if you need to compare all four routes before preparing the file. Each membership page keeps the matter documented, clear, and easier to review."
        panelImageAlt={`TAAG emblem representing the ${detail.navLabel} membership page`}
      />

      <BriefSummaryBlock
        eyebrow="Membership route summary"
        title={`${detail.navLabel} at a glance`}
        summary={geo.summary}
        points={[
          geo.purpose,
          `Best suited for: ${geo.whoShouldUse[0]}`,
          `Main limitation: ${geo.limitations[0]}`,
        ]}
      />

      <QuestionAnswerGrid
        eyebrow="Quick answers"
        title={`Quick answers about ${detail.navLabel.toLowerCase()}`}
        description="These short answers explain who should use this membership route, what it does, and what it does not do by itself."
        items={geo.quickAnswers}
      />

      <section className="section-space">
        <PageContainer>
          <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              <article className="surface-card p-7 sm:p-8">
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-green uppercase">
                  Purpose of this route
                </p>
                <p className="mt-5 text-base leading-8 text-slate-700">
                  {geo.purpose}
                </p>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {detail.overview}
                </p>
              </article>

              <article className="surface-card-soft p-7 sm:p-8">
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-green uppercase">
                  Who should use this route
                </p>
                <ul className="mt-5 grid gap-3">
                  {geo.whoShouldUse.map((item) => (
                    <li
                      key={item}
                      className="rounded-[1rem] border border-brand-green/12 bg-white/85 px-4 py-4 text-sm leading-7 text-slate-700"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              {detail.slug === "members-verification" ? (
                <MemberVerificationModule
                  basePath={detail.href}
                  query={verificationQuery}
                  searchState={verificationState}
                  records={verificationRecords}
                />
              ) : null}

              {detail.form ? <StructuredForm config={detail.form} /> : null}

              {detail.applicationForm ? (
                <OnlineApplicationForm config={detail.applicationForm} />
              ) : null}

              {detail.feeTable ? <FeeStructurePanel config={detail.feeTable} /> : null}

              <article className="surface-card-blue p-7 sm:p-8">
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
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.9rem] bg-brand-blue text-sm font-bold text-white">
                          {index + 1}
                        </div>
                        <p className="text-sm leading-7 text-slate-700">{step}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </article>

            </div>

            <aside className="space-y-6">
              <ContactInfoBlock
                label={detail.noteTitle}
                title="Important note"
                description={detail.note}
                tone="soft"
              />

              <article className="surface-card p-7">
                <p className="text-sm font-semibold tracking-[0.18em] text-brand-blue uppercase">
                  Documents required
                </p>
                <ul className="mt-5 grid gap-3">
                  {detail.requirements.map((item) => (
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

              <article className="surface-card-dark p-7">
                <p className="text-sm font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                  Other membership routes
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
        eyebrow={ctaContent.eyebrow}
        title={ctaContent.title}
        description={ctaContent.description}
        actions={ctaContent.actions}
      />
    </main>
  );
}
