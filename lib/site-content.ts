export const associationName = "Travel Agencies Association Gujranwala";
export const associationShortName = "TAAG";

export const siteDescription =
  "Official website of the Travel Agencies Association Gujranwala, providing association information, membership procedures, service guidance, election notices, and Secretariat contact.";

export type NavigationChild = {
  label: string;
  href: string;
};

export type NavigationItem = {
  label: string;
  href: string;
  children?: NavigationChild[];
};

export type StructuredFormField = {
  name: string;
  label: string;
  kind?: "text" | "email" | "tel" | "textarea" | "select" | "number" | "file";
  placeholder?: string;
  helpText?: string;
  required?: boolean;
  options?: string[];
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "decimal" | "email" | "tel" | "url";
  pattern?: string;
  min?: number;
  max?: number;
  rows?: number;
  accept?: string;
};

export type StructuredFormConfig = {
  kicker?: string;
  title: string;
  description: string;
  noteTitle?: string;
  note: string;
  privacyTitle?: string;
  privacyNote?: string;
  submitLabel: string;
  completionTitle: string;
  completionText: string;
  fields: StructuredFormField[];
};

export type ApplicationUploadField = {
  name: string;
  label: string;
  description: string;
  accept?: string;
  required?: boolean;
};

export type OnlineApplicationSection = {
  title: string;
  description: string;
  fields: StructuredFormField[];
};

export type OnlineApplicationFormConfig = {
  kicker?: string;
  title: string;
  description: string;
  noteTitle?: string;
  note: string;
  privacyTitle?: string;
  privacyNote?: string;
  declarationLabel: string;
  declarationHelp?: string;
  submitLabel: string;
  completionTitle: string;
  completionText: string;
  sections: OnlineApplicationSection[];
  uploadFields: ApplicationUploadField[];
};

export type FeeTableRow = {
  item: string;
  amount: string;
  timing: string;
  detail: string;
  statusLabel?: string;
};

export type FeeStructureConfig = {
  caption: string;
  description: string;
  rows: FeeTableRow[];
  notesTitle: string;
  notes: string[];
  policyTitle: string;
  policyItems: string[];
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type VerificationRecord = {
  agencyName: string;
  membershipId: string;
  phoneNumber: string;
  city: string;
  contact: string;
  status: "verified" | "review" | "inactive";
  statusLabel: string;
  validity?: string;
};

export type VerificationSearchQuery = {
  agencyName?: string;
  membershipId?: string;
  phoneNumber?: string;
};

export type ServiceAccent = "green" | "blue" | "neutral";

export type ServiceAudienceProfile = {
  title: string;
  description: string;
};

export type TimelineStep = {
  label: string;
  title: string;
  description: string;
};

export type ElectionDateItem = {
  label: string;
  dateLabel: string;
  description: string;
};

export type NoticeCardItem = {
  label: string;
  title: string;
  description: string;
  meta?: string;
  href?: string;
  linkLabel?: string;
};

export type ContactMethodItem = {
  label: string;
  value: string;
  href?: string;
  description: string;
};

export type AvailabilityItem = {
  label: string;
  title: string;
  description: string;
};

export type MembershipDetail = {
  slug: string;
  navLabel: string;
  href: string;
  kicker: string;
  title: string;
  shortDescription: string;
  heroDescription: string;
  overview: string;
  highlights: string[];
  requirements: string[];
  process: string[];
  noteTitle: string;
  note: string;
  form?: StructuredFormConfig;
  applicationForm?: OnlineApplicationFormConfig;
  feeTable?: FeeStructureConfig;
};

export type ServiceDetail = {
  slug: string;
  navLabel: string;
  href: string;
  kicker: string;
  accent: ServiceAccent;
  title: string;
  shortDescription: string;
  heroDescription: string;
  supportRoleTitle: string;
  supportRoleDescription: string;
  overview: string;
  highlights: string[];
  audience: ServiceAudienceProfile[];
  requestRequirements: string[];
  process: string[];
  scope: string[];
  importantNotes: string[];
  faqs: FAQItem[];
  noteTitle: string;
  note: string;
  form?: StructuredFormConfig;
};

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "About TAAG", href: "/about" },
  { label: "President", href: "/president" },
  { label: "Media Coverage", href: "/media-coverage" },
  {
    label: "Membership",
    href: "/membership",
    children: [
      { label: "Members Form", href: "/membership/members-form" },
      {
        label: "Members Verification",
        href: "/membership/members-verification",
      },
      { label: "Apply Online", href: "/membership/apply-online" },
      { label: "Fee Structure", href: "/membership/fee-structure" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Visa Recommendation Letter",
        href: "/services/visa-recommendation-letter",
      },
      {
        label: "Customer Complaint",
        href: "/services/customer-complain",
      },
      {
        label: "Airline Workshops & Seminars",
        href: "/services/airline-workshops-seminars",
      },
      {
        label: "Airline Agreements",
        href: "/services/airline-agreements",
      },
      {
        label: "Trade Dispute Resolution",
        href: "/services/trade-dispute-resolution",
      },
      {
        label: "Travel Agency Registration Process",
        href: "/services/travel-agency-registration-process",
      },
    ],
  },
  { label: "Elections", href: "/elections" },
  { label: "Contact Us", href: "/contact" },
];

export const topBarMessage = "Official association website";

export const locationLine =
  "Gujranwala, Punjab, Pakistan | Official membership, services, and Secretariat information";

export const homeHighlights = [
  {
    title: "Collective Representation",
    description:
      "A single institutional platform for travel agencies in Gujranwala to speak with consistency, credibility, and professional discipline.",
  },
  {
    title: "Orderly Procedures",
    description:
      "Membership, complaints, recommendation letters, and registration matters are framed around documented process rather than informal handling.",
  },
  {
    title: "Sector Coordination",
    description:
      "TAAG supports practical liaison with airlines, trade stakeholders, and the wider travel ecosystem where coordinated member facilitation is required.",
  },
];

export const heroStats = [
  {
    value: "04",
    label: "Membership windows",
    description: "Structured routes for admission, verification, online intake, and fee guidance.",
  },
  {
    value: "06",
    label: "Service desks",
    description: "Defined service categories for operational requests and member support.",
  },
  {
    value: "03",
    label: "Governance stages",
    description: "A disciplined election cycle built on notices, scrutiny, and orderly transition.",
  },
];

export const heroFocusAreas = [
  "Official representation for travel agencies in Gujranwala",
  "Published routes for membership, services, and verification",
  "Secretariat-led communication for association matters",
];

export const homeNoticeCards = [
  {
    label: "Membership readiness",
    title: "Organize agency records before committee scrutiny.",
    description:
      "The membership section explains the documents, review steps, and readiness points expected from new and existing applicants.",
    href: "/membership",
  },
  {
    label: "Complaint awareness",
    title: "Route grievances through an orderly written process.",
    description:
      "Customer complaint handling begins with facts, chronology, and supporting references so the matter can be reviewed responsibly.",
    href: "/services/customer-complain",
  },
  {
    label: "Election discipline",
    title: "Protect continuity through notices, scrutiny, and record keeping.",
    description:
      "Election communication should be timely, transparent, and consistent with association rules and standing requirements.",
    href: "/elections",
  },
];

export const aboutPillars = [
  {
    title: "Trade representation",
    description:
      "TAAG provides a collective representative platform for travel agencies in Gujranwala when shared trade matters require a formal and coordinated voice.",
  },
  {
    title: "Professional discipline",
    description:
      "The association promotes orderly documentation, responsible conduct, and procedural clarity so trade matters are handled with greater consistency and care.",
  },
  {
    title: "Public confidence",
    description:
      "A visible institutional presence helps the public understand where to seek guidance, how to present complaints, and how TAAG's role fits within the wider travel sector.",
  },
];

export const associationPrinciples = [
  "Complete records before formal review",
  "Respectful communication and responsible trade conduct",
  "Clear routes for membership, complaints, and member services",
  "Structured liaison with airlines and other stakeholders where required",
  "Transparent governance through notices and documented procedure",
  "A disciplined public image for the association and its members",
];

export const aboutMissionVision = [
  {
    label: "Mission",
    title: "To represent and support travel agencies through an organised association framework.",
    description:
      "TAAG provides a structured platform for membership, coordination, and trade-related support while maintaining documented procedure, public responsibility, and Secretariat oversight.",
  },
  {
    label: "Vision",
    title: "A more organised and credible travel trade in Gujranwala.",
    description:
      "The association aims to strengthen confidence in the local travel sector through clear standards, constructive representation, and a dependable public presence.",
  },
];

export const aboutTradeMilestones = [
  {
    label: "01",
    title: "A collective representative voice",
    description:
      "TAAG gives travel agencies a recognised platform when trade concerns or stakeholder engagement require more than isolated follow-up by individual businesses.",
  },
  {
    label: "02",
    title: "Clearer operating expectations",
    description:
      "By reinforcing documentary readiness, member standing, and written process, the association helps agencies approach common matters with greater clarity and less uncertainty.",
  },
  {
    label: "03",
    title: "Better stakeholder coordination",
    description:
      "Airlines, service partners, and other stakeholders can engage more effectively when sector concerns are framed through a formal association route backed by clear records.",
  },
  {
    label: "04",
    title: "Greater public confidence",
    description:
      "An official association presence supports trust by showing that the local travel trade values accountability, documented communication, and orderly public dealing.",
  },
];

export const aboutMemberSupport = [
  {
    label: "Membership guidance",
    title: "Application, verification, and standing matters",
    description:
      "TAAG provides defined routes for member intake, documentary preparation, verification, and fee guidance so agencies know where each formal matter belongs.",
    href: "/membership",
    linkLabel: "Membership routes",
  },
  {
    label: "Service facilitation",
    title: "Recommendation letters, workshops, and member services",
    description:
      "Members can use structured service routes when a matter requires institutional coordination, documentary review, or association support.",
    href: "/services",
    linkLabel: "Service routes",
  },
  {
    label: "Governance continuity",
    title: "Election communication and governance participation",
    description:
      "The association provides a framework for notices, scrutiny, and orderly office transition so governance remains formal, visible, and documented.",
    href: "/elections",
    linkLabel: "Election overview",
  },
];

export const aboutPublicSupport = [
  {
    label: "Public guidance",
    title: "A visible point of reference for the travel trade",
    description:
      "The TAAG website helps visitors understand what the association handles, how communication should be prepared, and where different matters should be directed.",
    href: "/contact",
    linkLabel: "Contact guidance",
  },
  {
    label: "Complaint facilitation",
    title: "A formal route for documented concerns",
    description:
      "Where a grievance needs first-level association attention, TAAG expects a written chronology, supporting records, and a clear requested outcome so the matter can be reviewed responsibly.",
    href: "/services/customer-complain",
    linkLabel: "Complaint route",
  },
  {
    label: "Responsible communication",
    title: "Clear expectations for contact and follow-up",
    description:
      "The public is better served when requests identify the agency, subject, responsible person, and supporting references from the outset.",
    href: "/contact",
    linkLabel: "Contact Secretariat",
  },
];

export const aboutRepresentationBlocks = [
  {
    label: "Office-bearers",
    title: "Association leadership",
    description:
      "TAAG's public representation is exercised through duly recognised office-bearers acting within association rules, official notices, and defined responsibilities.",
  },
  {
    label: "Executive body",
    title: "Committee representation",
    description:
      "Committees and elected representatives translate member concerns into formal association positions, sector dialogue, and decisions that support continuity in the trade.",
  },
  {
    label: "Secretariat",
    title: "Administrative continuity",
    description:
      "The Secretariat supports documented communication, file handling, meeting coordination, and follow-up so association representation is backed by orderly administration.",
  },
];

export const governanceSteps = [
  {
    title: "Notice and nomination schedule",
    description:
      "Election communication announces the schedule, nomination requirements, and submission windows with adequate notice for eligible members.",
  },
  {
    title: "Scrutiny and standing review",
    description:
      "Nomination papers and voter status are reviewed against member standing, documentary compliance, and the eligibility conditions stated in the notice.",
  },
  {
    title: "Polling and office transition",
    description:
      "Polling arrangements, result notification, record preservation, and transfer of responsibilities must support continuity and institutional confidence.",
  },
];

export const governanceGuidance = [
  "Official circulars remain the primary source for dates, nominations, and voter guidance.",
  "A clear record of eligibility decisions and objections should be maintained during scrutiny.",
  "Polling arrangements should be accessible, orderly, and communicated in writing.",
];

export const electionsOverviewPoints = [
  {
    title: "Institutional continuity",
    description:
      "Election communication should show that office transition is part of a wider governance process, not an isolated event.",
  },
  {
    title: "Neutral public presentation",
    description:
      "Election information should be presented in a formal and neutral voice, with procedure stated clearly and without commentary.",
  },
  {
    title: "Notice-led communication",
    description:
      "Dates, eligibility conditions, and result-related information should be anchored to official circulars and notices issued by the association.",
  },
];

export const electionParticipationProfiles = [
  {
    label: "Eligibility",
    title: "Members in good standing",
    description:
      "Participation is linked to member standing, documentary compliance, and the eligibility conditions set out in the relevant election notice.",
  },
  {
    label: "Nomination",
    title: "Candidates and proposers",
    description:
      "Nomination documents, supporting signatures, and declarations must be filed within the announced schedule and reviewed through the proper scrutiny process.",
  },
  {
    label: "Participation",
    title: "Voters and office-bearers",
    description:
      "Members should rely on officially issued voter guidance, polling information, and result notices rather than informal messages or assumptions.",
  },
];

export const electionImportantDates: ElectionDateItem[] = [
  {
    label: "Election notice",
    dateLabel: "To Be Announced",
    description:
      "The official election circular and schedule will be published through authorised TAAG notice channels.",
  },
  {
    label: "Nomination window",
    dateLabel: "To Be Announced",
    description:
      "Submission dates for nomination papers, supporting documents, and related forms will be published here once notified.",
  },
  {
    label: "Scrutiny and objections",
    dateLabel: "To Be Announced",
    description:
      "Any scrutiny stage, objection period, or standing review will be reflected here exactly as issued in the formal schedule.",
  },
  {
    label: "Polling / result day",
    dateLabel: "To Be Announced",
    description:
      "Polling venue, timing, and result information will be published here in one clear reference block.",
  },
];

export const electionNoticeCards: NoticeCardItem[] = [
  {
    label: "Notice board",
    title: "Election notices will appear in this section.",
    description:
      "Current election circulars, candidate guidance, scrutiny updates, and result-related announcements will be published here when authorised for release.",
    meta: "Official election notice space",
  },
  {
    label: "Announcement format",
    title: "Official notices should remain concise and documentary.",
    description:
      "Each notice should identify the subject, issue date, relevant stage of the process, and any required member action without editorial language.",
    meta: "For circulars, amendments, and polling guidance",
  },
  {
    label: "Member guidance",
    title: "Questions should be directed to the Secretariat where clarification is required.",
    description:
      "Where a notice refers to eligibility, nomination forms, or polling procedure, members should verify the latest position through the Secretariat rather than relying on informal copies.",
    meta: "Contact route for election clarification",
    href: "/contact",
    linkLabel: "Election queries",
  },
];

export const electionArchiveCards: NoticeCardItem[] = [
  {
    label: "Archive-ready",
    title: "General Body election summary",
    description:
      "This space can carry a verified summary of a completed election cycle, including office term, official result reference, and publication date.",
    meta: "For certified historical summary",
  },
  {
    label: "Archive-ready",
    title: "Office-bearer transition note",
    description:
      "This archive card can record the formal transfer of responsibilities, incoming office-bearers, and any official transition communication released by the association.",
    meta: "For transition communication",
  },
  {
    label: "Archive-ready",
    title: "Result notice reference",
    description:
      "This slot can carry a linked result notice, circular number, or archive-ready PDF reference once officially published.",
    meta: "For result notice or archive document",
  },
];

export const contactBlocks = [
  {
    label: "Secretariat Office",
    title: "Gujranwala, Punjab, Pakistan",
    description:
      "Association coordination, member guidance, and official follow-up are handled through the TAAG Secretariat.",
  },
  {
    label: "Working coordination",
    title: "Scheduled during working days",
    description:
      "Meetings, submissions, and service follow-up are best arranged in advance so complete files can be reviewed responsibly.",
  },
  {
    label: "Written correspondence",
    title: "Membership, services, and governance matters",
    description:
      "Each written request should identify the agency, subject, responsible person, and supporting references relevant to the matter.",
  },
];

export const contactChecklist = [
  "Agency name and full business address",
  "Responsible contact person and mobile number",
  "Clear subject line identifying the request category",
  "Supporting records arranged in the same order they are referenced",
];

export const associationContactDirectory = {
  location: "Gujranwala, Punjab, Pakistan",
  website: "https://www.taag.pk",
  email: "contact@taag.pk",
  phoneNote:
    "Official office phone references appear in TAAG materials and can be inserted here once the website directory is finalised.",
};

export const contactMethods: ContactMethodItem[] = [
  {
    label: "Website",
    value: "www.taag.pk",
    href: "https://www.taag.pk",
    description:
      "Use the official TAAG website for membership guidance, service routes, elections information, and public association updates.",
  },
  {
    label: "Email",
    value: "contact@taag.pk",
    href: "mailto:contact@taag.pk",
    description:
      "Written correspondence is the most reliable way to share references, service questions, and official queries.",
  },
  {
    label: "Location",
    value: "Gujranwala, Punjab, Pakistan",
    description:
      "Secretariat coordination and in-person follow-up should be arranged in advance so the right file or reference can be reviewed.",
  },
  {
    label: "Phone references",
    value: "Editable office phone slot",
    description:
      "Official office phone references can be added here once the public contact directory is confirmed.",
  },
];

export const contactAvailability: AvailabilityItem[] = [
  {
    label: "Office availability",
    title: "Secretariat coordination during working days",
    description:
      "Visitors should approach the office through prior coordination where possible so the correct file, subject, or responsible person is available.",
  },
  {
    label: "Meeting guidance",
    title: "In-person follow-up by prior arrangement",
    description:
      "Membership, complaint, service, and governance matters are easier to handle when a meeting is linked to a clear subject and supporting references.",
  },
  {
    label: "Written enquiries",
    title: "Email and website contact routes remain preferred",
    description:
      "Written communication can be sent at any time, while practical review and follow-up will take place through the Secretariat's normal working coordination.",
  },
];

export const contactSocialLinks: ContactMethodItem[] = [
  {
    label: "Official website",
    value: "www.taag.pk",
    href: "https://www.taag.pk",
    description: "Primary public website",
  },
  {
    label: "Official email",
    value: "contact@taag.pk",
    href: "mailto:contact@taag.pk",
    description: "General association correspondence",
  },
  {
    label: "Social profiles",
    value: "Add official profiles when confirmed",
    description:
      "Verified social media profiles may be listed here once they are approved for official website use.",
  },
];

export const contactMapPlaceholder = {
  title: "Map and location section",
  description:
    "The map section can be updated once the official Secretariat address and location pin are approved for public publishing. Until then, Gujranwala, Punjab, Pakistan remains the published association location.",
};

export const membershipSectionPanel = {
  eyebrow: "Membership framework",
  title: "Membership matters should move through a documented route.",
  description:
    "TAAG's membership section is arranged around four clear routes: member information, standing verification, online application, and fee guidance.",
};

export const membershipSectionHighlights = [
  "Members Form",
  "Members Verification",
  "Apply Online",
  "Fee Structure",
];

export const membershipWhyJoin = [
  {
    label: "01",
    title: "Recognised standing within the local trade",
    description:
      "Membership places an agency within a recognised association framework and gives it a clearer institutional connection to Gujranwala's organised travel trade.",
  },
  {
    label: "02",
    title: "Access to formal association routes",
    description:
      "Verification, recommendation requests, workshops, and other member-facing matters are easier to handle when the agency approaches TAAG through a proper membership relationship.",
  },
  {
    label: "03",
    title: "Stronger discipline in records and communication",
    description:
      "A formal membership route encourages agencies to maintain clearer records, more responsible Secretariat communication, and better continuity in trade-facing matters.",
  },
];

export const membershipBenefits = [
  {
    label: "Association benefit",
    title: "Institutional identity for the agency",
    description:
      "Membership signals that the agency values structured association standards, formal trade communication, and a recognised local industry platform.",
  },
  {
    label: "Association benefit",
    title: "Defined access to member-facing service routes",
    description:
      "Where policy and standing permit, member agencies can approach TAAG through clearer routes for verification, recommendation letters, workshops, and sector facilitation.",
  },
  {
    label: "Association benefit",
    title: "Closer connection to notices and coordination",
    description:
      "Membership helps agencies stay aligned with association notices, election communication, trade updates, and collective matters affecting the sector.",
  },
  {
    label: "Association benefit",
    title: "Greater confidence in professional conduct",
    description:
      "A documented member relationship supports more orderly public dealing, more reliable file preparation, and a clearer standard of business presentation.",
  },
];

export const membershipEligibilityProfiles = [
  {
    label: "Who should apply",
    title: "Operating travel agencies in the local trade",
    description:
      "Agencies with an identifiable office, responsible management, and a clear business profile in or around Gujranwala should approach membership through the formal route.",
  },
  {
    label: "Who should apply",
    title: "Agencies preparing an organised first file",
    description:
      "Newer or regularising businesses that want to structure their records before scrutiny can use the membership section to understand where each part of the process belongs.",
  },
  {
    label: "Who should apply",
    title: "Businesses needing formal standing support",
    description:
      "Existing or returning member agencies that require verification, fee guidance, or renewed documentary order should use the relevant membership page.",
  },
];

export const membershipReadinessChecklist = [
  "A clear agency name, office address, and responsible contact person",
  "Ownership or management details that remain consistent across records",
  "Relevant registrations, business identity material, and supporting references",
  "Readiness to follow official notices, scrutiny steps, and Secretariat guidance",
];

export const membershipFaqs: FAQItem[] = [
  {
    question: "Does the online application itself grant membership?",
    answer:
      "No. The online application page is an intake route. Formal membership remains subject to documentary scrutiny, association rules, and the appropriate approval process.",
  },
  {
    question: "Which page should an existing member use?",
    answer:
      "Existing members should usually begin with Members Verification when standing needs confirmation, or Fee Structure when the matter relates to membership charges and current categories.",
  },
  {
    question: "What kind of documents should be ready before applying?",
    answer:
      "Applicants should generally be ready with agency identity details, office information, responsible ownership or management contacts, and the supporting records relevant to their business profile.",
  },
  {
    question: "Are fee amounts published on the website?",
    answer:
      "The website explains fee categories, but actual amounts should be confirmed through the latest official circular or Secretariat instruction.",
  },
  {
    question: "Can TAAG review an incomplete file?",
    answer:
      "Initial guidance may still be possible, but membership scrutiny works best when the file is complete, legible, and internally consistent.",
  },
];

export const membershipVerificationPreviewRecords: VerificationRecord[] = [
  {
    agencyName: "Gujranwala Travel Services",
    membershipId: "TAAG-M-024",
    phoneNumber: "+92 300 1234567",
    city: "Gujranwala",
    contact: "Muhammad Faisal",
    status: "verified",
    statusLabel: "Member record available",
    validity: "Listed in the current website reference",
  },
  {
    agencyName: "Punjab Air Link",
    membershipId: "TAAG-M-031",
    phoneNumber: "+92 321 7654321",
    city: "Gujranwala",
    contact: "Ayesha Imran",
    status: "review",
    statusLabel: "Office confirmation advised",
    validity: "Reference found; latest standing should be confirmed with the Secretariat",
  },
];

function normalizeVerificationValue(value: string) {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}

export function hasVerificationQuery(query: VerificationSearchQuery) {
  return Object.values(query).some((value) => value?.trim());
}

export function findVerificationMatches(
  records: VerificationRecord[],
  query: VerificationSearchQuery,
) {
  return records.filter((record) => {
    const agencyMatch =
      !query.agencyName ||
      normalizeVerificationValue(record.agencyName).includes(
        normalizeVerificationValue(query.agencyName),
      );
    const membershipMatch =
      !query.membershipId ||
      normalizeVerificationValue(record.membershipId).includes(
        normalizeVerificationValue(query.membershipId),
      );
    const phoneMatch =
      !query.phoneNumber ||
      normalizeVerificationValue(record.phoneNumber).includes(
        normalizeVerificationValue(query.phoneNumber),
      );

    return agencyMatch && membershipMatch && phoneMatch;
  });
}

export const membershipDetails: MembershipDetail[] = [
  {
    slug: "members-form",
    navLabel: "Members Form",
    href: "/membership/members-form",
    kicker: "Membership",
    title: "Member information form and agency record",
    shortDescription:
      "Submit the core agency information TAAG requires for membership review, record updating, and file management.",
    heroDescription:
      "Use this page to prepare the agency record TAAG needs for membership review, record updates, or formal verification.",
    overview:
      "A complete member information form gives the Secretariat a clear record of the agency, its responsible representative, and its basic business profile before supporting documents are reviewed.",
    highlights: [
      "Agency profile",
      "Registration references",
      "Official contact record",
    ],
    requirements: [
      "Agency name, office address, city, and current phone, WhatsApp, and email details",
      "Owner or representative information with CNIC or business registration reference",
      "Licence, registration, or other business-identifying documents relevant to the agency file",
      "A short record of years in business and the main services currently offered",
    ],
    process: [
      "Complete the form carefully so agency and representative details remain consistent with supporting records.",
      "Review registration, licence, identity, and contact fields before treating the file as ready for association attention.",
      "Keep copies of supporting documents available in case the Secretariat requests documentary verification or clarification.",
    ],
    noteTitle: "Document handling note",
    note:
      "The member information form helps organise the agency record, but it does not replace documentary verification. The Secretariat may still request supporting identity, registration, or licence records before review proceeds.",
    form: {
      kicker: "Member information form",
      title: "Member information form",
      description:
        "Use this form to organise the core agency information TAAG may require for first review, file updating, or preliminary membership scrutiny.",
      noteTitle: "Before submission",
      note:
        "Review the agency profile carefully before submission and keep supporting records available for any follow-up requested by the Secretariat.",
      privacyTitle: "Privacy and trust note",
      privacyNote:
        "Information entered here should be used only for membership review, record management, and official association communication. Sensitive identity and business details should be handled only by authorised association personnel.",
      submitLabel: "Submit member information",
      completionTitle: "Member information prepared",
      completionText:
        "The information has been prepared in this session. Please review the entries and provide supporting records when requested by the Secretariat.",
      fields: [
        {
          name: "agencyName",
          label: "Agency Name",
          placeholder: "Enter the registered or trading name of the agency",
          required: true,
          autoComplete: "organization",
        },
        {
          name: "representativeName",
          label: "Owner / Representative Name",
          placeholder: "Enter the full name of the owner or authorised representative",
          required: true,
          autoComplete: "name",
        },
        {
          name: "cnicOrRegistrationId",
          label: "CNIC / Registration ID",
          placeholder: "Enter CNIC or relevant business registration ID",
          helpText:
            "Provide either the representative's CNIC reference or the business registration identifier relevant to the file.",
          required: true,
          autoComplete: "off",
          inputMode: "numeric",
        },
        {
          name: "city",
          label: "City",
          placeholder: "Enter the city of the principal office",
          required: true,
          autoComplete: "address-level2",
        },
        {
          name: "officeAddress",
          label: "Office Address",
          kind: "textarea",
          placeholder:
            "Provide the principal office address and any location details needed for association records",
          required: true,
          autoComplete: "street-address",
          rows: 4,
        },
        {
          name: "phoneNumber",
          label: "Phone Number",
          kind: "tel",
          placeholder: "Enter the main office or direct contact number",
          required: true,
          autoComplete: "tel",
          inputMode: "tel",
        },
        {
          name: "whatsAppNumber",
          label: "WhatsApp Number",
          kind: "tel",
          placeholder: "Enter the WhatsApp number used for association contact",
          autoComplete: "tel",
          inputMode: "tel",
        },
        {
          name: "email",
          label: "Email",
          kind: "email",
          placeholder: "Enter the agency or representative email address",
          required: true,
          autoComplete: "email",
          inputMode: "email",
        },
        {
          name: "licenseDetails",
          label: "License / Registration Details",
          kind: "textarea",
          placeholder:
            "Provide licence numbers, registration details, issuing authority, or other relevant business references",
          helpText:
            "Include the main registration or licensing references you want associated with the membership file.",
          required: true,
          rows: 4,
        },
        {
          name: "yearsInBusiness",
          label: "Years in Business",
          kind: "number",
          placeholder: "Enter the number of years the agency has been operating",
          required: true,
          inputMode: "numeric",
          min: 0,
          max: 100,
        },
        {
          name: "servicesOffered",
          label: "Services Offered",
          kind: "textarea",
          placeholder:
            "List the principal services offered by the agency, such as ticketing, tours, visa assistance, or corporate travel handling",
          required: true,
          rows: 4,
        },
        {
          name: "comments",
          label: "Comments",
          kind: "textarea",
          placeholder:
            "Add any additional membership-related note, clarification, or file context for the Secretariat",
          rows: 4,
        },
      ],
    },
  },
  {
    slug: "members-verification",
    navLabel: "Members Verification",
    href: "/membership/members-verification",
    kicker: "Membership",
    title: "Members verification and standing check",
    shortDescription:
      "Search TAAG's published reference by agency name, membership ID, or recorded phone number.",
    heroDescription:
      "Use this page to check whether an agency appears in TAAG's published reference before relying on a claimed association link.",
    overview:
      "Verification matters because it helps customers, stakeholders, and member agencies confirm whether a business appears in TAAG's current published reference. Final confirmation still depends on the underlying association record.",
    highlights: [
      "Agency search",
      "Membership ID search",
      "Phone reference search",
    ],
    requirements: [
      "The agency name as used in business communication or association contact",
      "Membership ID where available on documents, circulars, or association references",
      "A phone number that may already be associated with the member record",
    ],
    process: [
      "Search with one or more known identifiers such as agency name, membership ID, or phone number.",
      "Review the result carefully and use it only as a guide to the association reference available on the website.",
      "Where a result is unclear or no record appears, contact the Secretariat for official confirmation against association files.",
    ],
    noteTitle: "Official verification note",
    note:
      "Website verification is informative only. Official confirmation depends on TAAG association records, and any discrepancy should be referred to the Secretariat.",
  },
  {
    slug: "apply-online",
    navLabel: "Apply Online",
    href: "/membership/apply-online",
    kicker: "Membership",
    title: "Online application for TAAG membership",
    shortDescription:
      "Submit an organised membership application summary before documentary scrutiny begins.",
    heroDescription:
      "Use the online application route to present your agency profile, business record, and supporting details in a structured format for initial TAAG review.",
    overview:
      "This page is intended to help prospective members present a disciplined first submission. It brings together identity details, operational information, and supporting document references in one organised application record.",
    highlights: [
      "Structured online application",
      "Document-ready membership intake",
      "Review-friendly agency summary",
    ],
    requirements: [
      "Registered agency details, business address, and the responsible applicant's designation",
      "Business registration references, NTN or related tax identity, and years in operation",
      "A short explanation of the services your agency provides and why you seek TAAG membership",
      "Scanned supporting records such as registration evidence, proprietor CNIC copy, or office proof for the eventual upload workflow",
    ],
    process: [
      "Complete the online application with accurate agency identity, applicant, and office information.",
      "Attach or prepare the supporting records that are typically reviewed with an initial membership file.",
      "The Secretariat or reviewing office can then examine the application summary and advise whether anything further is required before scrutiny.",
      "Formal membership remains subject to association rules, documentary review, and the appropriate approval sequence.",
    ],
    noteTitle: "Submission and review note",
    note:
      "Submission through this page begins the intake process only. Final admission, standing confirmation, and any request for original records remain subject to official TAAG review and association procedure.",
    applicationForm: {
      kicker: "Online membership intake",
      title: "Online membership application",
      description:
        "Complete the application below so the association receives a clear first summary of your agency, operations, and documentary readiness.",
      noteTitle: "Before submission",
      note:
        "Review the application carefully before submission and ensure the supporting records cited in the form can be produced promptly if requested.",
      privacyTitle: "Privacy and trust",
      privacyNote:
        "Please provide business information that you are authorised to share on behalf of the agency. TAAG should use submitted material only for membership intake, review correspondence, and record clarification.",
      declarationLabel:
        "I confirm that the information provided is accurate to the best of my knowledge and that supporting documents can be presented to TAAG when formally requested.",
      declarationHelp:
        "Submission through this page does not by itself grant membership. The association may request further records, clarifications, or an in-office file before any approval decision.",
      submitLabel: "Submit application",
      completionTitle: "Application prepared",
      completionText:
        "The application has been prepared in this session. Please keep the reference information and supporting records available for any follow-up requested by the Secretariat.",
      sections: [
        {
          title: "Applicant and agency profile",
          description:
            "Begin with the core identity details that allow the association to recognise the agency, the applicant, and the responsible point of contact.",
          fields: [
            {
              name: "agencyName",
              label: "Agency Name",
              placeholder: "Enter the registered agency name",
              required: true,
              autoComplete: "organization",
            },
            {
              name: "applicantName",
              label: "Applicant Name",
              placeholder: "Enter the full name of the applicant",
              required: true,
              autoComplete: "name",
            },
            {
              name: "designation",
              label: "Designation",
              placeholder:
                "Managing Director, Proprietor, Partner, or authorised representative",
              required: true,
              autoComplete: "organization-title",
            },
            {
              name: "email",
              label: "Email",
              kind: "email",
              placeholder: "Enter the official correspondence email",
              required: true,
              autoComplete: "email",
              inputMode: "email",
            },
            {
              name: "phone",
              label: "Phone",
              kind: "tel",
              placeholder: "Enter the primary contact number",
              required: true,
              autoComplete: "tel",
              inputMode: "tel",
            },
            {
              name: "officeAddress",
              label: "Office Address",
              kind: "textarea",
              placeholder:
                "Provide the principal office address with market, road, and locality details",
              required: true,
              autoComplete: "street-address",
              rows: 4,
            },
          ],
        },
        {
          title: "Business and operational information",
          description:
            "Share the registration and operating details that help the Secretariat understand the business structure and current travel-service scope.",
          fields: [
            {
              name: "registrationDetails",
              label: "Business Registration Details",
              placeholder:
                "Licence, company registration, or other business registration reference",
              required: true,
            },
            {
              name: "ntn",
              label: "NTN / Business Tax Reference",
              placeholder: "Enter the NTN or relevant tax identifier",
              required: true,
              inputMode: "text",
            },
            {
              name: "yearsInOperation",
              label: "Years in Operation",
              kind: "number",
              placeholder: "Enter completed years",
              required: true,
              inputMode: "numeric",
              min: 0,
              max: 60,
            },
            {
              name: "travelServices",
              label: "Type of Travel Services",
              kind: "select",
              required: true,
              options: [
                "Ticketing and reservations",
                "Tours and leisure travel",
                "Visa consultancy and travel assistance",
                "Corporate travel management",
                "Umrah / religious travel services",
                "Mixed travel operations",
              ],
            },
            {
              name: "serviceScope",
              label: "Services Offered",
              kind: "textarea",
              placeholder:
                "Describe the agency's main travel services, market focus, and customer segment",
              required: true,
              rows: 4,
            },
            {
              name: "reasonToJoin",
              label: "Why you want to join TAAG",
              kind: "textarea",
              placeholder:
                "Explain why the agency is seeking association membership and what support or representation is most relevant",
              required: true,
              rows: 5,
            },
          ],
        },
      ],
      uploadFields: [
        {
          name: "registrationProof",
          label: "Business registration document",
          description:
            "Upload a scan or PDF of the main business or travel-related registration record.",
          accept: ".pdf,.jpg,.jpeg,.png,.webp",
          required: true,
        },
        {
          name: "ntnProof",
          label: "NTN or tax record",
          description:
            "Attach a copy of the NTN certificate or other tax-related business reference where applicable.",
          accept: ".pdf,.jpg,.jpeg,.png,.webp",
        },
        {
          name: "officeProof",
          label: "Office proof or identity support",
          description:
            "This can include office evidence, proprietor CNIC support, or another relevant record expected during intake.",
          accept: ".pdf,.jpg,.jpeg,.png,.webp",
        },
      ],
    },
  },
  {
    slug: "fee-structure",
    navLabel: "Fee Structure",
    href: "/membership/fee-structure",
    kicker: "Membership",
    title: "Membership fee structure and payment guidance",
    shortDescription:
      "Review TAAG membership fee categories, payment timing, and the official guidance that applies before making any remittance.",
    heroDescription:
      "Review the main TAAG membership fee categories, understand when each charge may apply, and rely only on official payment instructions before making any remittance.",
    overview:
      "This page helps agencies understand the structure of common membership-related charges without confusing general guidance with an official payment demand. Approved amounts, payment channels, and any change in category should always be confirmed through the latest TAAG circular, office notice, or Secretariat advice.",
    highlights: [
      "Editable official fee schedule",
      "Membership and standing charges",
      "Payment-policy guidance",
    ],
    requirements: [
      "Review the latest TAAG circular or office notice before paying any amount.",
      "Confirm whether the amount relates to new admission, annual renewal, verification, or administrative handling.",
      "Keep agency name, membership reference, and payment category aligned on every receipt or transfer reference.",
      "Retain proof of payment so the Secretariat can match the transaction to the correct file.",
    ],
    process: [
      "Identify the fee category that applies to the agency's current membership matter.",
      "Check the latest approved notice or confirm the amount through the Secretariat before remitting payment.",
      "Record the agency name, payment category, and any membership reference in the transaction details.",
      "Keep proof of payment ready for scrutiny, renewal, or any association file update.",
    ],
    noteTitle: "Official payment notice",
    note:
      "The categories shown on this page are for guidance only. Final figures should be published or confirmed only through authorised circulars, office notices, or direct Secretariat communication.",
    feeTable: {
      caption: "Membership fee schedule",
      description:
        "The schedule below explains the main fee categories. Amounts should be read only with the latest authorised TAAG instruction.",
      rows: [
        {
          item: "Membership Registration Fee",
          amount: "To be notified by official circular",
          timing: "One-time on admission",
          detail:
            "Applied when a new applicant's membership file is taken forward for formal admission processing and record opening.",
          statusLabel: "Official notice required",
        },
        {
          item: "Annual Renewal Fee",
          amount: "To be notified by official circular",
          timing: "Payable on renewal cycle",
          detail:
            "Used for continued member standing, subscription continuity, and yearly association record maintenance.",
          statusLabel: "Official notice required",
        },
        {
          item: "Verification Fee",
          amount: "To be notified by official circular",
          timing: "When record confirmation is requested",
          detail:
            "May apply where formal member verification or a record-based standing confirmation requires dedicated office handling.",
          statusLabel: "Official notice required",
        },
        {
          item: "Administrative Charges",
          amount: "To be notified by official circular",
          timing: "When specific office processing applies",
          detail:
            "Used only where administrative processing, file duplication, or a specific membership-related office task has been officially notified.",
          statusLabel: "Official notice required",
        },
      ],
      notesTitle: "Explanatory notes",
      notes: [
        "This page explains fee categories for guidance only. It should not be treated as a demand notice in the absence of an official TAAG instruction.",
        "Where the association revises a category or amount, the latest approved circular takes precedence over any earlier saved or printed reference.",
        "If a fee is connected to a pending scrutiny, verification, or renewal matter, applicants should reference that file clearly before making payment.",
      ],
      policyTitle: "Payment policy and official handling",
      policyItems: [
        "Payments should be made only through the channel, account, or office instruction formally communicated by TAAG.",
        "Every payment record should mention the agency name and the relevant fee category so the Secretariat can allocate it correctly.",
        "Proof of payment should be retained until the associated membership matter is fully acknowledged or updated in association records.",
        "If any amount, channel, or due date appears unclear, agencies should contact the Secretariat before proceeding.",
      ],
    },
  },
];

export const serviceSupportRoles = [
  {
    label: "Facilitation role",
    title: "TAAG supports process, communication, and trade coordination.",
    description:
      "The association's service role is generally facilitative. It helps members and the public understand what should be documented, how a matter should be presented, and where coordinated follow-up may be useful.",
  },
  {
    label: "Careful positioning",
    title: "Service language should remain accurate about authority and outcome.",
    description:
      "Recommendation support, complaint handling, dispute facilitation, and registration guidance should be explained with clear limits and without implying government or judicial powers.",
  },
  {
    label: "Documented handling",
    title: "Clear records improve fairness and speed.",
    description:
      "When a request identifies the agency, the issue, and the supporting references from the outset, the Secretariat can review the matter with less avoidable back-and-forth.",
  },
];

export const serviceHandlingSteps = [
  {
    label: "01",
    title: "Prepare the request clearly",
    description:
      "Identify the service route, the responsible person, and the core issue before approaching the association.",
  },
  {
    label: "02",
    title: "Attach references in order",
    description:
      "Supporting documents, correspondence, and file references should match the facts stated in the written request.",
  },
  {
    label: "03",
    title: "Allow review and follow-up",
    description:
      "TAAG can then assess whether the matter falls within facilitation, recommendation support, guidance, or coordination.",
  },
];

export const complaintFairDealingStatement =
  "TAAG expects complaint handling to remain grounded in facts, records, and respectful communication rather than accusation or pressure.";

export const complaintTimelineSteps: TimelineStep[] = [
  {
    label: "01",
    title: "Submit",
    description:
      "Present the complaint in writing with the customer name, agency name, case reference, and the main facts in clear sequence.",
  },
  {
    label: "02",
    title: "Review",
    description:
      "The Secretariat can review the file to confirm whether the matter falls within the association's complaint-facilitation scope and whether the record is complete enough to proceed.",
  },
  {
    label: "03",
    title: "Contact and verification",
    description:
      "Where appropriate, TAAG may contact the relevant agency or party to clarify facts, verify references, or request additional information linked to the complaint.",
  },
  {
    label: "04",
    title: "Facilitation and follow-up",
    description:
      "If the matter remains within scope, the association may facilitate communication or first-level follow-up. Any outcome remains dependent on facts, records, and the response of the relevant parties.",
  },
];

export const complaintDisclaimerPoints = [
  "TAAG facilitates complaint routing and first-level review only within its proper scope.",
  "Any outcome depends on the facts presented, the supporting record, and the response of the relevant parties.",
  "The association should not be treated as a court, regulator, or substitute for legal process.",
];

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "visa-recommendation-letter",
    navLabel: "Visa Recommendation Letter",
    href: "/services/visa-recommendation-letter",
    kicker: "Services",
    accent: "blue",
    title: "Visa recommendation letter support",
    shortDescription:
      "A documented service route for members who may require formal association recommendation support in legitimate travel-related cases.",
    heroDescription:
      "This route explains how TAAG may review and facilitate a visa recommendation letter request where the case is legitimate, documented, and suitable for association-level support.",
    supportRoleTitle: "Recommendation support, not visa authority",
    supportRoleDescription:
      "TAAG may provide recommendation support where association policy, member standing, and documentary sufficiency justify it. The association does not issue visas or guarantee a decision by any embassy, mission, or authority.",
    overview:
      "A visa recommendation letter should be approached as formal association correspondence rather than a routine note. The request should explain the purpose of travel, identify the member agency connection, and provide enough supporting detail for a careful Secretariat review.",
    highlights: ["Written request", "Documentary support", "Member standing"],
    audience: [
      {
        title: "Member agencies handling legitimate travel cases",
        description:
          "This route is for agencies that need association recommendation support connected to a genuine travel file, business purpose, or documented client matter.",
      },
      {
        title: "Applicants able to present supporting references",
        description:
          "The service is most suitable where the agency can provide a clear request letter, traveler context, and documentary references in one orderly file.",
      },
      {
        title: "Agencies in current standing with TAAG",
        description:
          "Where association support depends on member standing, the Secretariat may need to confirm that the agency's membership position is current before proceeding.",
      },
    ],
    requestRequirements: [
      "A written request explaining the purpose of travel and why recommendation support is being sought",
      "Relevant traveler, employer, or case references that help establish the file clearly",
      "Member agency details and any standing information relevant to the association review",
      "Any itinerary, invitation, or supporting correspondence relied upon in the request",
    ],
    process: [
      "Submit the request in writing with the travel purpose, agency connection, and intended use of the recommendation clearly stated.",
      "Attach the supporting references in a sequence that allows the Secretariat to review the file quickly and responsibly.",
      "Allow the association to examine relevance, documentary sufficiency, and member standing before any recommendation support is considered.",
      "Where a letter is found appropriate, use it strictly within the scope for which it was issued.",
    ],
    scope: [
      "Member-facing travel matters where association support may assist a properly documented case",
      "Requests that can be understood and assessed through written records",
      "Cases where any recommendation remains consistent with association policy and responsible communication",
    ],
    importantNotes: [
      "A recommendation letter is supportive correspondence only and should never be represented as a visa approval or official guarantee.",
      "Incomplete records or unclear travel purpose may delay review or lead the Secretariat to request further clarification.",
      "TAAG should issue recommendation support only where the association is satisfied that the request fits policy and member standing.",
    ],
    faqs: [
      {
        question: "Does TAAG issue visas or influence embassy decisions?",
        answer:
          "No. TAAG does not issue visas and should not claim control over embassy, mission, or government decisions. This route only concerns recommendation support where appropriate.",
      },
      {
        question: "Is a recommendation letter automatic for every member request?",
        answer:
          "No. Each request should be reviewed on its own documentary record, purpose, and relevance to association policy and standing.",
      },
      {
        question: "What helps the Secretariat review the request quickly?",
        answer:
          "A concise request letter, clear traveler context, member agency details, and supporting references presented in the same order in which they are mentioned.",
      },
    ],
    noteTitle: "Issuance principle",
    note:
      "A recommendation remains conditional on documentary sufficiency, the nature of the case, and association policy. It should not be assumed as automatic.",
  },
  {
    slug: "customer-complain",
    navLabel: "Customer Complaint",
    href: "/services/customer-complain",
    kicker: "Services",
    accent: "green",
    title: "Customer complaint desk",
    shortDescription:
      "A formal complaint-intake and facilitation route for travel-related grievances that may require documented association review.",
    heroDescription:
      "Use this page to submit a documented complaint summary so TAAG can consider whether the matter falls within association review, facilitation, or a further clarification route.",
    supportRoleTitle: "Facilitation and first review",
    supportRoleDescription:
      "TAAG's complaint role is facilitative and procedural. The association can encourage disciplined communication, written review, and first-level follow-up, but it does not replace a court, regulator, or private contractual process.",
    overview:
      "Complaint handling works best when it begins with facts rather than fragments. A written chronology, supporting references, and a clear requested outcome help the Secretariat distinguish between misunderstanding, service delay, documentary gaps, and matters that may justify first-level association facilitation.",
    highlights: ["Fair dealing", "Evidence-based review", "Orderly follow-up"],
    audience: [
      {
        title: "Customers who need a documented first complaint route",
        description:
          "This page is suitable for complainants who want to present a travel-related grievance clearly, with supporting references and a specific requested outcome.",
      },
      {
        title: "Member agencies responding to a complaint record",
        description:
          "The route also helps agencies understand the kind of documentation and factual chronology that may be expected when a complaint is being reviewed.",
      },
      {
        title: "Cases where written clarification may prevent escalation",
        description:
          "Some complaints benefit from careful written review before positions become more rigid or the parties move immediately toward outside forums.",
      },
    ],
    requestRequirements: [
      "Complainant details and the agency or booking reference involved",
      "A concise chronology of what happened and when",
      "Receipts, tickets, correspondence, or other supporting evidence where available",
      "A clear statement of the outcome or response being requested",
    ],
    process: [
      "State the issue in writing and identify the complainant, the agency, and the booking or service matter involved.",
      "Attach supporting references that help verify the chronology and reduce avoidable factual confusion.",
      "Allow the Secretariat to review whether the complaint is suitable for facilitation, clarification, or another documented follow-up route.",
      "Where further contact is necessary, keep communication focused on facts, records, and proposed resolution rather than informal exchanges.",
    ],
    scope: [
      "Booking, refund, payment, or service-delivery grievances that can be described on record",
      "Communication gaps that may benefit from a documented first review",
      "Complaints where disciplined industry-level facilitation may help the parties clarify positions",
    ],
    importantNotes: [
      "TAAG can facilitate and help structure communication, but it should not be described as a judicial or regulatory authority.",
      "A complaint file is stronger when dates, receipts, tickets, and prior messages are included in a clear sequence.",
      "Where a matter involves legal rights or government regulation, complainants may still need to approach the appropriate external forum separately.",
    ],
    faqs: [
      {
        question: "Does filing a complaint here guarantee a refund or settlement?",
        answer:
          "No. This route helps structure the complaint and may support first-level facilitation, but outcomes depend on the facts, records, and the response of the parties involved.",
      },
      {
        question: "What should a complainant submit first?",
        answer:
          "A short chronology, the agency or booking reference, direct contact details, and the core supporting documents that explain the complaint clearly.",
      },
      {
        question: "Can TAAG handle every consumer dispute on behalf of the customer?",
        answer:
          "TAAG can review and facilitate certain complaints responsibly, but the association should not be treated as a substitute for legal process, regulatory action, or private contractual remedies.",
      },
    ],
    noteTitle: "Complaint handling note",
    note:
      "TAAG facilitates complaint routing and first review within its scope. Any response or follow-up depends on the facts presented, the available record, and the cooperation of the relevant parties.",
    form: {
      kicker: "Complaint intake",
      title: "Complaint submission form",
      description:
        "Use this form to organise the complaint clearly before sending it through the formal Secretariat route.",
      noteTitle: "Before submission",
      note:
        "Review the complaint summary carefully and ensure the booking reference, supporting records, and requested outcome are stated clearly.",
      privacyTitle: "Complaint privacy note",
      privacyNote:
        "Please submit only the information needed to explain the complaint and support fair review. Sensitive documents should be shared carefully and only where relevant to the matter.",
      submitLabel: "Submit complaint",
      completionTitle: "Complaint prepared",
      completionText:
        "The complaint summary has been prepared in this session. Keep the supporting records available for any follow-up requested by the Secretariat.",
      fields: [
        {
          name: "customerName",
          label: "Customer Name",
          placeholder: "Enter the full name of the complainant",
          required: true,
          autoComplete: "name",
        },
        {
          name: "phone",
          label: "Phone",
          kind: "tel",
          placeholder: "Enter a contact number for follow-up",
          required: true,
          autoComplete: "tel",
          inputMode: "tel",
        },
        {
          name: "email",
          label: "Email",
          kind: "email",
          placeholder: "Enter an email address for written correspondence",
          required: true,
          autoComplete: "email",
          inputMode: "email",
        },
        {
          name: "agencyName",
          label: "Agency Name",
          placeholder: "Enter the name of the travel agency involved",
          required: true,
          autoComplete: "organization",
        },
        {
          name: "caseReference",
          label: "Booking / Case Reference",
          placeholder: "Enter the booking code, file number, or another relevant reference",
          required: true,
        },
        {
          name: "complaintCategory",
          label: "Complaint Category",
          kind: "select",
          options: [
            "Booking or reservation issue",
            "Refund or payment concern",
            "Service communication issue",
            "Documentation or ticketing concern",
            "Other travel-service complaint",
          ],
          required: true,
        },
        {
          name: "complaintDetails",
          label: "Complaint Details",
          kind: "textarea",
          placeholder:
            "Summarize the issue, the timeline, and the key supporting facts in clear sequence",
          required: true,
          rows: 6,
        },
        {
          name: "supportingDocument",
          label: "Supporting Document",
          kind: "file",
          helpText:
            "Attach only documents that are directly relevant to the complaint record.",
          accept: ".pdf,.jpg,.jpeg,.png,.webp",
        },
      ],
    },
  },
  {
    slug: "airline-workshops-seminars",
    navLabel: "Airline Workshops & Seminars",
    href: "/services/airline-workshops-seminars",
    kicker: "Services",
    accent: "blue",
    title: "Airline workshops and seminars",
    shortDescription:
      "Capacity-building sessions that translate airline policy, operational updates, and procedural changes into useful guidance for member agencies.",
    heroDescription:
      "This route explains how TAAG can support workshops and seminars that strengthen member readiness on airline procedures, reservations practice, and operational changes.",
    supportRoleTitle: "Professional learning and sector readiness",
    supportRoleDescription:
      "TAAG can coordinate or facilitate training-oriented sessions with an emphasis on practical knowledge, member awareness, and responsible communication of airline or industry updates.",
    overview:
      "Workshops and seminars should be presented as professional development rather than event promotion. The aim is to help travel agencies understand current procedures, ask informed questions, and improve readiness on matters that affect day-to-day operations.",
    highlights: ["Capacity building", "Policy updates", "Professional readiness"],
    audience: [
      {
        title: "Member agencies seeking current operational guidance",
        description:
          "This route suits agencies that need practical updates on airline documentation, fare handling, refund procedures, or reservation-related policy changes.",
      },
      {
        title: "Association leadership planning collective learning sessions",
        description:
          "It also supports office-bearers or committees coordinating a session that addresses a shared knowledge gap within the local travel trade.",
      },
      {
        title: "Industry partners contributing structured briefings",
        description:
          "Where appropriate, airline or sector representatives can be engaged in a formal session that keeps the focus on useful, documented learning outcomes.",
      },
    ],
    requestRequirements: [
      "Clear topic scope and intended learning outcome",
      "Relevant airline or industry update requiring member awareness",
      "An audience that benefits from structured explanation and discussion",
      "Timing, format, and session coordination details where planning has already begun",
    ],
    process: [
      "Identify the policy update, operational issue, or training gap that should be addressed through a workshop or seminar.",
      "Define a practical session format with a clear agenda, audience, and learning objective.",
      "Coordinate speakers, notices, and member communication through orderly association channels.",
      "Share key takeaways or follow-up guidance in a way that members can actually use in practice.",
    ],
    scope: [
      "Airline documentation and policy updates",
      "Refunds, changes, and operational procedure briefings",
      "Trade-oriented seminars that reinforce service professionalism",
    ],
    importantNotes: [
      "Workshops are most useful when the topic is current, practical, and directly connected to member work.",
      "Association communication about a session should focus on learning outcomes rather than promotional language.",
      "Where airline participation is involved, the session scope and intended member benefit should be stated clearly in advance.",
    ],
    faqs: [
      {
        question: "What kind of workshop topics are most relevant for TAAG members?",
        answer:
          "Topics that directly affect reservations practice, documentation expectations, airline procedure updates, refund handling, and day-to-day operational readiness are usually the most valuable.",
      },
      {
        question: "Are workshops only for large agencies or established members?",
        answer:
          "No. Smaller agencies and newer operators may benefit significantly from structured learning sessions, especially where procedures are changing or complex.",
      },
      {
        question: "How should a workshop request be framed?",
        answer:
          "It should identify the topic, the expected audience, the practical outcome, and why a coordinated association session would be useful.",
      },
    ],
    noteTitle: "Training approach",
    note:
      "The most useful sessions are practical, current, and clearly tied to member work. Workshop communication should remain formal and focused on learning outcomes.",
  },
  {
    slug: "airline-agreements",
    navLabel: "Airline Agreements",
    href: "/services/airline-agreements",
    kicker: "Services",
    accent: "neutral",
    title: "Airline agreements and institutional liaison",
    shortDescription:
      "Support for structured dialogue with airlines where recurring procedural matters or shared member concerns call for coordinated association engagement.",
    heroDescription:
      "This page explains how TAAG can support organised liaison with airlines where common trade issues, procedural friction, or sector coordination require a disciplined collective approach.",
    supportRoleTitle: "Institutional liaison and coordinated engagement",
    supportRoleDescription:
      "TAAG can help frame member concerns for airline dialogue where the issue is collective, documented, and suitable for association-level coordination rather than individual commercial complaint.",
    overview:
      "Airline agreements and liaison should be approached as institutional coordination rather than partnership promotion. The value of this route lies in presenting a shared issue clearly, documenting its impact on agencies, and engaging airlines in a professional way that supports better working clarity for the trade.",
    highlights: ["Collective facilitation", "Stakeholder dialogue", "Professional coordination"],
    audience: [
      {
        title: "Members affected by a recurring airline procedure issue",
        description:
          "This route is suitable where several agencies are facing a similar airline communication, policy, or operational difficulty that may justify coordinated association engagement.",
      },
      {
        title: "Office-bearers preparing a collective representation",
        description:
          "The association may need to organise a common position, supported by examples and file references, before approaching an airline or sector stakeholder.",
      },
      {
        title: "Matters requiring trade-level clarity rather than private dispute handling",
        description:
          "This service is not designed for every individual agency disagreement. It is most useful where a wider group of members may benefit from structured liaison.",
      },
    ],
    requestRequirements: [
      "A clearly defined issue or opportunity affecting members collectively",
      "Supporting references that explain the operational impact",
      "A scope of engagement that fits association-level liaison",
      "Examples or case references showing why the matter is broader than a single isolated complaint",
    ],
    process: [
      "Describe the issue in terms that both airline stakeholders and member agencies can understand without ambiguity.",
      "Gather examples, references, or operational evidence showing the practical effect on the trade.",
      "Frame the engagement around realistic outcomes, professional tone, and coordinated member interest.",
      "Use association-level dialogue where that route is more constructive than isolated agency-by-agency follow-up.",
    ],
    scope: [
      "Recurring airline procedure issues affecting multiple members",
      "Collective facilitation on policy communication gaps",
      "Institutional dialogue supporting more orderly member-airline relations",
    ],
    importantNotes: [
      "TAAG should present airline liaison as coordinated trade facilitation, not as a promise of preferential treatment or guaranteed commercial outcome.",
      "The strongest association approach is one supported by recurring examples and a clearly defined trade concern.",
      "Purely private commercial disagreements may require a different route if they do not raise a wider member issue.",
    ],
    faqs: [
      {
        question: "Is this page for a single booking dispute with an airline?",
        answer:
          "Usually no. This route is intended for broader procedural or trade-related issues affecting multiple members or requiring association-level dialogue.",
      },
      {
        question: "What makes an airline matter suitable for TAAG coordination?",
        answer:
          "A clearly documented issue, recurring effect on member agencies, and a practical reason why collective engagement would be more useful than isolated follow-up.",
      },
      {
        question: "Does TAAG negotiate commercial terms on behalf of every agency?",
        answer:
          "The association may facilitate or coordinate dialogue where appropriate, but it should not imply authority to resolve every private commercial arrangement between an airline and an individual agency.",
      },
    ],
    noteTitle: "Liaison principle",
    note:
      "Association engagement should stay disciplined, documented, and focused on outcomes that genuinely support the travel trade rather than individual commercial disputes.",
  },
  {
    slug: "trade-dispute-resolution",
    navLabel: "Trade Dispute Resolution",
    href: "/services/trade-dispute-resolution",
    kicker: "Services",
    accent: "green",
    title: "Trade dispute resolution support",
    shortDescription:
      "A first-level facilitation route for trade disputes where orderly communication and documentary review may help avoid unnecessary escalation.",
    heroDescription:
      "This route outlines how TAAG can facilitate first-level trade dispute communication through written positions, record-based review, and a settlement-minded professional approach.",
    supportRoleTitle: "Facilitation before escalation",
    supportRoleDescription:
      "TAAG can encourage a neutral, documented first discussion between parties in the trade where that may help clarify the record or support settlement-minded communication. It does not replace court process or formal arbitration.",
    overview:
      "Disputes within the travel trade are less likely to spiral when the parties are asked to set out the facts clearly, identify the documents they rely on, and explain the outcome they seek. TAAG can help structure that first stage where association-level facilitation is appropriate and the matter is suitable for disciplined written discussion.",
    highlights: ["Written positions", "Neutral facilitation", "Settlement-minded process"],
    audience: [
      {
        title: "Parties in the travel trade with a documented disagreement",
        description:
          "This route is intended for agencies, suppliers, or related trade actors who can present the dispute on record and identify the relevant supporting documents.",
      },
      {
        title: "Cases where early clarification may reduce escalation",
        description:
          "Some disputes benefit from a first-level neutral structure before the parties commit to more adversarial or expensive paths.",
      },
      {
        title: "Matters suitable for association facilitation",
        description:
          "The route works best where the issue is capable of orderly discussion and where TAAG's involvement is likely to support clearer communication rather than deepen conflict.",
      },
    ],
    requestRequirements: [
      "A clear statement of the dispute and the parties involved",
      "Invoices, references, correspondence, or other supporting records",
      "Any prior effort made to settle the matter directly",
      "The outcome, clarification, or settlement direction being requested",
    ],
    process: [
      "Receive the dispute in writing with the main facts, the parties involved, and the requested outcome.",
      "Review the supporting references to establish the basic record and identify the main points of disagreement.",
      "Encourage a disciplined first-level exchange or facilitation route where the matter appears suitable for association involvement.",
      "Where settlement is not immediately possible, clarify the record so the parties better understand the remaining issues.",
    ],
    scope: [
      "Commercial disagreements within the travel trade",
      "Matters that benefit from record-based clarification",
      "Cases where early mediation may reduce further escalation",
    ],
    importantNotes: [
      "TAAG's role is facilitative and communication-focused; it should not be described as a court, tribunal, or formal arbitrator unless a separate legal framework clearly applies.",
      "The association can help structure written positions, but the parties remain responsible for the facts and records they submit.",
      "Where a dispute involves legal enforcement, regulatory breach, or urgent rights concerns, external professional advice may still be necessary.",
    ],
    faqs: [
      {
        question: "Does this route replace legal action or formal arbitration?",
        answer:
          "No. It is a first-level facilitation route intended to encourage clearer written positions and possible early settlement-minded discussion where appropriate.",
      },
      {
        question: "What should each side prepare before approaching TAAG?",
        answer:
          "A concise written statement, the relevant invoices or correspondence, and any prior attempts to resolve the issue directly between the parties.",
      },
      {
        question: "When is a dispute suitable for association facilitation?",
        answer:
          "When the matter can be described clearly on record, the parties are identifiable, and there is a realistic possibility that disciplined communication may help clarify or settle the issue.",
      },
    ],
    noteTitle: "Resolution principle",
    note:
      "This route is designed to encourage fair, documented settlement discussion. It does not replace court process or formal arbitration where those are required.",
  },
  {
    slug: "travel-agency-registration-process",
    navLabel: "Travel Agency Registration Process",
    href: "/services/travel-agency-registration-process",
    kicker: "Services",
    accent: "blue",
    title: "Travel agency registration process guidance",
    shortDescription:
      "A practical guidance route for agencies preparing their records, compliance material, and business profile for a review-ready registration file.",
    heroDescription:
      "Use this route to understand how a new or regularising travel agency can organise a cleaner, more review-ready business file before approaching the relevant registration or licensing process.",
    supportRoleTitle: "Guidance on file readiness and preparation",
    supportRoleDescription:
      "TAAG can provide institutional guidance on how a travel agency should organise its records, supporting references, and business profile. The association should not be described as the licensing authority unless a specific delegated role exists.",
    overview:
      "Many registration delays begin with a weak or disorganised first file. This page is intended to reduce confusion by explaining the sequence of preparation, the kind of records that are usually expected, and the value of presenting a coherent business profile before formal review begins.",
    highlights: ["Readiness sequence", "Compliance guidance", "Review-ready file"],
    audience: [
      {
        title: "New travel agencies planning a formal start",
        description:
          "This route helps businesses that are entering the travel trade and want a clearer picture of how to organise their first registration-related file.",
      },
      {
        title: "Existing operators regularising documentation",
        description:
          "It is also useful for agencies that already operate in some form but need to improve their documentary order before taking a formal step.",
      },
      {
        title: "Businesses seeking structured readiness guidance",
        description:
          "The page is valuable when the applicant needs practical guidance on business identity records, office details, ownership references, and presentation order.",
      },
    ],
    requestRequirements: [
      "Business identity, office address, and responsible ownership record",
      "Supporting registrations and operational profile details",
      "A complete file that reduces avoidable clarification requests",
      "Any tax, compliance, or office references relevant to the applicant's operating model",
    ],
    process: [
      "Prepare the business file with identity records, office details, and ownership or management information first.",
      "Add supporting registrations, tax references, and operational profile documents in a logical sequence.",
      "Check that names, addresses, and business references remain consistent across the file before presentation.",
      "Present the file as a coherent package so any further guidance or scrutiny can happen with less avoidable clarification.",
    ],
    scope: [
      "New travel agencies preparing their initial file",
      "Applicants who need structure before making a formal approach",
      "Cases where orderly preparation can shorten review time",
    ],
    importantNotes: [
      "TAAG may guide agencies on file preparation and documentary readiness, but the relevant government or licensing authority remains responsible for any formal approval unless explicitly stated otherwise.",
      "A clean first file does not guarantee registration, but it reduces confusion and helps the reviewing authority or office understand the business more efficiently.",
      "Inconsistent agency names, addresses, or ownership details across documents often create avoidable delay during review.",
    ],
    faqs: [
      {
        question: "Does TAAG itself register a travel agency?",
        answer:
          "This page is framed as guidance on readiness and document organisation. Formal approval or registration remains with the relevant authority unless a clearly defined delegated process exists.",
      },
      {
        question: "What makes a registration file easier to review?",
        answer:
          "Consistent business identity details, a clear office address, responsible ownership information, and supporting records arranged in a logical order.",
      },
      {
        question: "Why use this route before making a formal application elsewhere?",
        answer:
          "Because a better-organised file reduces confusion, shortens clarification cycles, and helps the applicant approach formal review with more confidence.",
      },
    ],
    noteTitle: "Preparation principle",
    note:
      "A well-ordered file does not guarantee approval, but it significantly improves the clarity and efficiency of the review stage.",
  },
];

export function getMembershipDetail(slug: string) {
  return membershipDetails.find((item) => item.slug === slug);
}

export function getServiceDetail(slug: string) {
  return serviceDetails.find((item) => item.slug === slug);
}
