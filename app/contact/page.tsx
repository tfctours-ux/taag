import type { Metadata } from "next";
import { BriefSummaryBlock } from "@/components/brief-summary-block";
import { StructuredData } from "@/components/seo/structured-data";
import { CTASection } from "@/components/cta-section";
import { PageContainer } from "@/components/page-container";
import { PageHero } from "@/components/page-hero";
import { StructuredForm } from "@/components/structured-form";
import { QuestionAnswerGrid } from "@/components/question-answer-grid";
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from "@/lib/seo";
import { pageGeoQuestions, pageGeoSummaries } from "@/lib/geo-content";
import {
  associationContactDirectory,
  contactAvailability,
  contactChecklist,
  contactMapPlaceholder,
  contactMethods,
  contactSocialLinks,
  type StructuredFormConfig,
} from "@/lib/site-content";

export const metadata: Metadata = buildMetadata({
  title: "Contact TAAG Secretariat",
  description:
    "Contact the TAAG Secretariat for membership guidance, travel complaint support in Gujranwala, service enquiries, and official association correspondence.",
  path: "/contact",
  keywords: [
    "contact taag gujranwala",
    "travel complaint gujranwala",
    "travel agencies association gujranwala contact",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Contact Us", path: "/contact" },
];

const contactFormConfig: StructuredFormConfig = {
  kicker: "Secretariat enquiry",
  title: "Send an enquiry to TAAG",
  description:
    "Use this enquiry form to send a clear message to the association. The structure helps the Secretariat identify the subject quickly and route the enquiry responsibly.",
  noteTitle: "Before submission",
  note:
    "Review the subject, contact details, and references carefully before submission so the enquiry can be routed without avoidable delay.",
  privacyTitle: "Contact privacy note",
  privacyNote:
    "Please share only the information necessary for the Secretariat to understand the enquiry. References, attachments, and contact details should be relevant to the matter being raised.",
  submitLabel: "Submit enquiry",
  completionTitle: "Enquiry prepared",
  completionText:
    "The enquiry has been prepared in this session. Keep the subject details and supporting references available for any follow-up requested by the Secretariat.",
  fields: [
    {
      name: "fullName",
      label: "Full Name",
      placeholder: "Enter your full name",
      required: true,
      autoComplete: "name",
    },
    {
      name: "organization",
      label: "Agency / Organization",
      placeholder: "Enter the agency or organization name",
      autoComplete: "organization",
    },
    {
      name: "email",
      label: "Email",
      kind: "email",
      placeholder: "Enter an email address for reply",
      required: true,
      autoComplete: "email",
      inputMode: "email",
    },
    {
      name: "phone",
      label: "Phone",
      kind: "tel",
      placeholder: "Enter a contact number",
      required: true,
      autoComplete: "tel",
      inputMode: "tel",
    },
    {
      name: "inquiryCategory",
      label: "Enquiry Category",
      kind: "select",
      options: [
        "Membership guidance",
        "Service request",
        "Complaint or facilitation matter",
        "Election or governance query",
        "General association correspondence",
      ],
      required: true,
    },
    {
      name: "subject",
      label: "Subject",
      placeholder: "Enter a short subject line",
      required: true,
    },
    {
      name: "message",
      label: "Message",
      kind: "textarea",
      placeholder:
        "Explain the enquiry, relevant references, and the type of follow-up required",
      required: true,
      rows: 6,
    },
    {
      name: "attachment",
      label: "Attachment",
      kind: "file",
      helpText:
        "Add only documents that are directly relevant to the enquiry.",
      accept: ".pdf,.jpg,.jpeg,.png,.webp",
    },
  ],
};

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 font-semibold text-brand-blue transition-colors hover:text-brand-blue-deep"
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
    >
      {children}
      <svg
        aria-hidden="true"
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
      >
        <path
          d="M2 6h8M7 3l3 3-3 3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  );
}

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <StructuredData
        data={[
          getBreadcrumbSchema(breadcrumbs),
          getWebPageSchema({
            path: "/contact",
            title: "Contact TAAG Secretariat",
            description:
              "Contact the TAAG Secretariat for membership guidance, service questions, complaints, and official association correspondence.",
            type: "ContactPage",
          }),
        ]}
      />
      <PageHero
        breadcrumbs={breadcrumbs}
        eyebrow="Contact Us"
        title="Contact the TAAG Secretariat through a clear and trusted route."
        description="The Contact page helps members, agencies, and visitors reach the association through structured and documented correspondence."
        highlights={[
          "Gujranwala, Punjab, Pakistan",
          "contact@taag.pk",
          "www.taag.pk",
        ]}
        actions={[
          { href: "#enquiry-form", label: "Get In Touch" },
          {
            href: "mailto:contact@taag.pk",
            label: "Email TAAG",
            variant: "secondary",
          },
        ]}
        panelEyebrow="Contact guidance"
        panelTitle="Use the contact route when the matter needs direct Secretariat attention."
        panelDescription="Membership, services, complaints, and governance matters are easier to review when they arrive with a clear subject, responsible contact, and supporting references from the start."
      />

      <BriefSummaryBlock
        eyebrow={pageGeoSummaries.contact.eyebrow}
        title={pageGeoSummaries.contact.title}
        summary={pageGeoSummaries.contact.summary}
        points={pageGeoSummaries.contact.points}
      />

      <QuestionAnswerGrid
        eyebrow="Quick answers"
        title="Questions about contacting TAAG"
        description="These short answers explain when to contact the Secretariat, what to include, and where the association operates."
        items={pageGeoQuestions.contact}
      />

      <section className="section-space">
        <PageContainer>
          <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">

            {/* Dark contact card */}
            <article className="relative overflow-hidden rounded-[2.25rem] border border-white/6 bg-slate-950 p-8 text-white sm:p-10">
              <div className="absolute inset-x-0 top-0 h-1 rounded-t-[2.25rem] bg-gradient-to-r from-brand-blue/60 via-brand-green/70 to-brand-blue-deep/50" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-12 top-8 h-60 w-60 rounded-full bg-brand-green/10 blur-[80px]" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 left-4 h-40 w-40 rounded-full bg-brand-blue/20 blur-[55px]" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-3.5 py-1.5">
                  <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <p className="text-[0.67rem] font-bold tracking-[0.22em] text-emerald-300 uppercase">Contact details</p>
                </div>

                <h2 className="mt-6 font-display text-[2rem] font-bold leading-[1.06] tracking-[-0.022em] text-white sm:text-[2.5rem]">
                  Secretariat contact information
                </h2>

                <address className="mt-8 not-italic space-y-3">
                  {[
                    { label: "Location", value: associationContactDirectory.location, href: undefined },
                    { label: "Email", value: associationContactDirectory.email, href: `mailto:${associationContactDirectory.email}` },
                    { label: "Website", value: associationContactDirectory.website.replace(/^https?:\/\//, ""), href: associationContactDirectory.website },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4 rounded-[1.2rem] border border-white/10 bg-white/6 px-4 py-3.5">
                      <p className="w-16 shrink-0 pt-0.5 text-[0.67rem] font-bold tracking-[0.2em] text-emerald-300/80 uppercase">{item.label}</p>
                      {item.href ? (
                        <ExternalLink href={item.href}>
                          <span className="text-[0.95rem] font-semibold text-white">{item.value}</span>
                        </ExternalLink>
                      ) : (
                        <p className="text-[0.95rem] leading-[1.72] text-slate-200">{item.value}</p>
                      )}
                    </div>
                  ))}
                </address>

                <div className="mt-5 rounded-[1.3rem] border border-white/10 bg-white/5 px-5 py-4">
                  <p className="text-[0.67rem] font-bold tracking-[0.2em] text-emerald-300/80 uppercase">Phone references</p>
                  <p className="mt-2 text-[0.9rem] leading-[1.78] text-slate-300">
                    {associationContactDirectory.phoneNote}
                  </p>
                </div>
              </div>
            </article>

            {/* Contact method cards */}
            <div className="grid gap-3 sm:grid-cols-2">
              {contactMethods.map((item, index) => (
                <article
                  key={item.label}
                  className={
                    index === 1
                      ? "relative overflow-hidden rounded-[1.75rem] border border-brand-blue/14 bg-brand-blue-deep p-6 text-white"
                      : "relative overflow-hidden rounded-[1.75rem] border border-brand-blue/10 bg-white p-6 shadow-sm"
                  }
                >
                  {index === 1 && (
                    <div aria-hidden="true" className="pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full bg-brand-green/20 blur-[36px]" />
                  )}
                  <div className="relative">
                    <p className={index === 1 ? "text-[0.67rem] font-bold tracking-[0.22em] text-emerald-300 uppercase" : "text-[0.67rem] font-bold tracking-[0.22em] text-brand-green uppercase"}>
                      {item.label}
                    </p>
                    <h3 className={index === 1 ? "mt-3 font-display text-[1.45rem] font-bold leading-[1.12] tracking-[-0.018em] text-white" : "mt-3 font-display text-[1.45rem] font-bold leading-[1.12] tracking-[-0.018em] text-brand-blue-deep"}>
                      {item.value}
                    </h3>
                    <p className={index === 1 ? "mt-3 text-[0.88rem] leading-[1.75] text-slate-300" : "mt-3 text-[0.88rem] leading-[1.75] text-slate-600"}>
                      {item.description}
                    </p>
                    {item.href ? (
                      <div className="mt-5">
                        <ExternalLink href={item.href}>
                          Open {item.label.toLowerCase()}
                        </ExternalLink>
                      </div>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>

          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <div className="grid gap-8 xl:grid-cols-[1.06fr_0.94fr] xl:items-start">

            <div id="enquiry-form">
              <StructuredForm config={contactFormConfig} />
            </div>

            <aside className="space-y-4">

              {/* Before sending checklist */}
              <article className="relative overflow-hidden rounded-[2rem] border border-brand-blue/14 bg-brand-blue-deep p-7 text-white sm:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full bg-brand-green/12 blur-[60px]" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 left-4 h-28 w-28 rounded-full bg-brand-blue/40 blur-[40px]" />
                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-3.5 py-1.5">
                    <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    <p className="text-[0.67rem] font-bold tracking-[0.22em] text-emerald-300 uppercase">Before sending an enquiry</p>
                  </div>
                  <ul className="mt-6 space-y-2.5">
                    {contactChecklist.map((item, i) => (
                      <li
                        key={item}
                        className="flex items-start gap-3.5 rounded-[1.1rem] border border-white/10 bg-white/7 px-4 py-3.5"
                      >
                        <span aria-hidden="true" className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/15 text-[0.6rem] font-bold text-emerald-300">
                          {i + 1}
                        </span>
                        <span className="text-[0.9rem] leading-[1.75] text-slate-200">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              {/* Trust card */}
              <article className="relative overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white p-7 shadow-sm sm:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 rounded-full bg-brand-soft-blue/60 blur-[48px]" />
                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-soft px-3.5 py-1.5">
                    <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-green" />
                    <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-green uppercase">Trust and clarity</p>
                  </div>
                  <h2 className="mt-5 font-display text-[1.6rem] font-bold leading-[1.1] tracking-[-0.02em] text-brand-blue-deep">
                    Clear requests support more responsible review.
                  </h2>
                  <p className="mt-3.5 text-[0.93rem] leading-[1.82] text-slate-600">
                    The contact route helps the Secretariat receive complete,
                    well-framed correspondence that can be understood without
                    unnecessary follow-up or uncertainty.
                  </p>
                </div>
              </article>

            </aside>
          </div>
        </PageContainer>
      </section>

      <section className="section-space section-rule">
        <PageContainer>
          <div className="grid gap-5 lg:grid-cols-[1fr_1fr] lg:items-start">

            {/* Location card */}
            <article className="relative overflow-hidden rounded-[2.25rem] border border-brand-blue/10 bg-white p-7 shadow-sm sm:p-9">
              <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full bg-brand-soft-blue/50 blur-[60px]" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-soft px-3.5 py-1.5">
                  <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-green" />
                  <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-green uppercase">Location and map</p>
                </div>
                <h2 className="mt-5 font-display text-[1.9rem] font-bold leading-[1.06] tracking-[-0.022em] text-brand-blue-deep">
                  TAAG location and map guidance
                </h2>
                <p className="mt-3.5 text-[0.96rem] leading-[1.88] text-slate-600">
                  {contactMapPlaceholder.description}
                </p>

                {/* Map placeholder */}
                <div className="mt-7 overflow-hidden rounded-[1.5rem] border border-brand-blue/8 bg-slate-50">
                  <div className="flex min-h-[16rem] items-center justify-center bg-gradient-to-br from-brand-soft-blue/30 via-white to-brand-soft/30 px-6 text-center">
                    <div className="max-w-sm">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-blue/12 bg-brand-soft-blue/50">
                        <span aria-hidden="true" className="block h-3 w-3 rounded-full bg-brand-blue/40" />
                      </div>
                      <p className="mt-4 font-display text-[1.4rem] font-bold tracking-[-0.018em] text-brand-blue-deep">
                        Gujranwala, Punjab, Pakistan
                      </p>
                      <p className="mt-3 text-[0.88rem] leading-[1.72] text-slate-500">
                        Map embed will appear here once the official Secretariat address is confirmed for public display.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Right column */}
            <div className="space-y-4">

              {/* Availability */}
              <article className="relative overflow-hidden rounded-[2.25rem] border border-brand-blue/10 bg-white p-7 shadow-sm sm:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute -left-6 -top-6 h-36 w-36 rounded-full bg-brand-soft/60 blur-[50px]" />
                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-soft px-3.5 py-1.5">
                    <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-green" />
                    <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-green uppercase">Availability</p>
                  </div>
                  <h2 className="mt-5 font-display text-[1.55rem] font-bold leading-[1.1] tracking-[-0.02em] text-brand-blue-deep">
                    Office hours and coordination guidance
                  </h2>
                  <div className="mt-6 space-y-3">
                    {contactAvailability.map((item, index) => (
                      <article
                        key={item.title}
                        className={
                          index === 1
                            ? "relative overflow-hidden rounded-[1.4rem] border border-brand-blue/14 bg-brand-blue-deep p-5 text-white"
                            : "rounded-[1.4rem] border border-brand-blue/8 bg-slate-50/80 p-5"
                        }
                      >
                        {index === 1 && (
                          <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-brand-green/18 blur-[24px]" />
                        )}
                        <div className="relative">
                          <p className={index === 1 ? "text-[0.66rem] font-bold tracking-[0.2em] text-emerald-300 uppercase" : "text-[0.66rem] font-bold tracking-[0.2em] text-brand-green uppercase"}>
                            {item.label}
                          </p>
                          <h3 className={index === 1 ? "mt-2.5 font-display text-[1.1rem] font-bold leading-[1.12] tracking-[-0.015em] text-white" : "mt-2.5 font-display text-[1.1rem] font-bold leading-[1.12] tracking-[-0.015em] text-brand-blue-deep"}>
                            {item.title}
                          </h3>
                          <p className={index === 1 ? "mt-2 text-[0.86rem] leading-[1.72] text-slate-300" : "mt-2 text-[0.86rem] leading-[1.72] text-slate-600"}>
                            {item.description}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </article>

              {/* Social / contact links */}
              <article className="relative overflow-hidden rounded-[2.25rem] border border-brand-blue/10 bg-white p-7 shadow-sm sm:p-8">
                <div aria-hidden="true" className="pointer-events-none absolute -right-6 -bottom-6 h-36 w-36 rounded-full bg-brand-soft-blue/50 blur-[50px]" />
                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-brand-blue/14 bg-slate-50 px-3.5 py-1.5">
                    <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-blue/50" />
                    <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-blue uppercase">Contact and social links</p>
                  </div>
                  <div className="mt-6 space-y-2.5">
                    {contactSocialLinks.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-start gap-4 rounded-[1.2rem] border border-brand-blue/8 bg-slate-50/80 px-4 py-3.5"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-[0.66rem] font-bold tracking-[0.2em] text-brand-green uppercase">{item.label}</p>
                          <p className="mt-1 text-[0.93rem] font-semibold text-brand-blue-deep">{item.value}</p>
                          <p className="mt-0.5 text-[0.82rem] leading-[1.65] text-slate-500">{item.description}</p>
                        </div>
                        {item.href ? (
                          <div className="shrink-0 pt-1">
                            <ExternalLink href={item.href}>Open</ExternalLink>
                          </div>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              </article>

            </div>
          </div>
        </PageContainer>
      </section>

      <CTASection
        eyebrow="Get in touch"
        title="Reach TAAG through a clear, complete, and trusted contact route."
        description="Whether the matter concerns membership, services, complaints, elections, or general correspondence, the strongest first approach is one that is written clearly and linked to the right references."
        actions={[
          { href: "#enquiry-form", label: "Send An Enquiry" },
          { href: "mailto:contact@taag.pk", label: "Email TAAG", variant: "quiet" },
        ]}
      />
    </main>
  );
}
