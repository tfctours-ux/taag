export type GeoFact = {
  label: string;
  value: string;
  description: string;
};

export type GeoSummaryBlock = {
  eyebrow: string;
  title: string;
  summary: string;
  points: string[];
};

export type GeoQuestionAnswer = {
  question: string;
  answer: string;
};

export type ServiceGeoContent = {
  summary: string;
  purpose: string;
  eligibility: string[];
  limitations: string[];
  quickAnswers: GeoQuestionAnswer[];
};

export type MembershipRouteGeoContent = {
  summary: string;
  purpose: string;
  whoShouldUse: string[];
  limitations: string[];
  quickAnswers: GeoQuestionAnswer[];
};

export const taagBriefSummary =
  "Travel Agencies Association Gujranwala (TAAG) is the official trade association for travel agencies in Gujranwala. The association provides membership guidance, service routes, governance information, and Secretariat contact for matters that require an institutional channel.";

export const taagEntityFacts: GeoFact[] = [
  {
    label: "What TAAG is",
    value: "Travel Agencies Association Gujranwala",
    description:
      "TAAG is the recognised association platform for travel agencies in Gujranwala.",
  },
  {
    label: "What TAAG does",
    value: "Membership, services, governance, and official guidance",
    description:
      "TAAG publishes formal routes for membership, member support, complaint handling, elections information, and Secretariat correspondence.",
  },
  {
    label: "Who TAAG serves",
    value: "Travel agencies, members, applicants, and the public",
    description:
      "TAAG primarily serves member agencies and applicants, while also guiding customers and stakeholders who need an official association contact point.",
  },
  {
    label: "Where TAAG operates",
    value: "Gujranwala, Punjab, Pakistan",
    description:
      "TAAG operates from Gujranwala and serves the local travel trade through a published institutional presence.",
  },
];

export const pageGeoSummaries: Record<
  "home" | "about" | "services" | "membership" | "elections" | "contact",
  GeoSummaryBlock
> = {
  home: {
    eyebrow: "TAAG in brief",
    title: "Official association guidance for member agencies, applicants, and the public",
    summary:
      "The homepage presents TAAG as the official trade association for travel agencies in Gujranwala and directs visitors to the correct route for membership, member services, media record, elections information, and Secretariat contact.",
    points: [
      "Official website of the Travel Agencies Association Gujranwala",
      "Published routes for membership, services, elections, media record, and contact",
      "Guidance for agencies, members, applicants, customers, and trade stakeholders",
    ],
  },
  about: {
    eyebrow: "Association summary",
    title: "TAAG's role, mandate, and institutional identity",
    summary:
      "The About page explains TAAG's representative role, its institutional purpose, and the standards of conduct and process that guide its work.",
    points: [
      "Representative platform for Gujranwala's travel trade",
      "Support built around published procedures and documented handling",
      "A public reference point for official association information",
    ],
  },
  services: {
    eyebrow: "Services summary",
    title: "Service routes with a defined association role",
    summary:
      "The Services section explains which matters TAAG can take up, what records are normally required, how each route works, and where the association's role stops.",
    points: [
      "Each service page sets out purpose, scope, process, and limitations",
      "Written records and supporting references remain central to review",
      "Visitors can identify the correct route before contacting the Secretariat",
    ],
  },
  membership: {
    eyebrow: "Membership summary",
    title: "Membership guidance organised into four clear routes",
    summary:
      "The Membership section helps agencies start, update, or verify their TAAG record through separate routes for form preparation, standing checks, online application, and fee guidance.",
    points: [
      "Guidance for both new applicants and existing members",
      "Route-based navigation reduces incomplete or misdirected submissions",
      "Requirements, process steps, and important notes are published clearly",
    ],
  },
  elections: {
    eyebrow: "Elections summary",
    title: "Election information presented through notice and procedure",
    summary:
      "The Elections page explains TAAG's governance process, participation requirements, and notice handling through a formal and neutral framework.",
    points: [
      "Governance stages are set out before live notices are issued",
      "Participation is linked to standing, scrutiny, and official circulars",
      "The page is structured for clear publication of notices and results",
    ],
  },
  contact: {
    eyebrow: "Contact summary",
    title: "How to reach the TAAG Secretariat",
    summary:
      "The Contact page explains how to reach TAAG for membership matters, service requests, complaints, governance queries, and official correspondence.",
    points: [
      "Official contact route for membership, services, and governance matters",
      "Written enquiries are preferred where documents or references apply",
      "TAAG operates from Gujranwala, Punjab, Pakistan",
    ],
  },
};

export const pageGeoQuestions: Record<
  "home" | "about" | "services" | "membership" | "elections" | "contact",
  GeoQuestionAnswer[]
> = {
  home: [
    {
      question: "What is TAAG?",
      answer:
        "TAAG is the Travel Agencies Association Gujranwala, the representative trade association for travel agencies in Gujranwala and the institutional body behind this website.",
    },
    {
      question: "What can visitors do here?",
      answer:
        "This website publishes TAAG's official routes for membership, service guidance, documented media coverage, elections information, and Secretariat contact.",
    },
    {
      question: "Who is this website for?",
      answer:
        "Member agencies, prospective applicants, customers seeking guidance, and trade stakeholders who need verified TAAG information or a formal association route should use this website.",
    },
  ],
  about: [
    {
      question: "What is TAAG's purpose?",
      answer:
        "TAAG exists to represent travel agencies in Gujranwala through organised membership, coordinated representation, and official communication.",
    },
    {
      question: "Who does TAAG represent?",
      answer:
        "TAAG represents travel agencies in Gujranwala and serves as their collective association platform.",
    },
    {
      question: "Where does TAAG operate?",
      answer:
        "TAAG operates from Gujranwala, Punjab, Pakistan and serves the local travel trade from that institutional base.",
    },
  ],
  services: [
    {
      question: "What kind of services does TAAG handle?",
      answer:
        "TAAG handles association services such as visa recommendation support, customer complaint facilitation, workshops, airline liaison, trade dispute assistance, and registration guidance.",
    },
    {
      question: "What should a visitor expect from a service page?",
      answer:
        "Each service page explains the purpose of the route, who it serves, what documents are usually needed, how the process works, and the limits of TAAG's role.",
    },
    {
      question: "Does TAAG act as a regulator or legal authority?",
      answer:
        "No. TAAG provides association support, facilitation, and guidance within its proper scope. It does not replace a regulator, court, or government authority.",
    },
  ],
  membership: [
    {
      question: "Who should use the TAAG membership section?",
      answer:
        "Travel agencies applying for TAAG membership, updating their record, verifying standing, or reviewing fee guidance should use the membership section.",
    },
    {
      question: "Why are membership matters divided into separate pages?",
      answer:
        "TAAG separates membership matters into four routes so agencies can use the page that matches the stage of their file.",
    },
    {
      question: "What helps a membership file move smoothly?",
      answer:
        "A complete agency profile, consistent business information, supporting records, and use of the correct route help reduce delay.",
    },
  ],
  elections: [
    {
      question: "What does the elections page explain?",
      answer:
        "It explains TAAG's election framework, participation expectations, notice handling, and the way official updates are issued.",
    },
    {
      question: "Should visitors rely on website dates alone?",
      answer:
        "No. Election dates and notices should always be read with the latest official TAAG circular or Secretariat confirmation.",
    },
    {
      question: "Who should use the elections page?",
      answer:
        "Members, candidates, proposers, voters, and anyone reviewing TAAG governance information should use the elections page.",
    },
  ],
  contact: [
    {
      question: "When should someone contact the TAAG Secretariat?",
      answer:
        "The Secretariat should be contacted for membership guidance, service questions, complaint follow-up, election queries, or official correspondence.",
    },
    {
      question: "What should be included in a TAAG enquiry?",
      answer:
        "A clear subject, the agency or person name, contact details, and the relevant references or supporting records should be included.",
    },
    {
      question: "Where is TAAG based?",
      answer: "TAAG is based in Gujranwala, Punjab, Pakistan.",
    },
  ],
};

export const serviceGeoContent: Record<string, ServiceGeoContent> = {
  "visa-recommendation-letter": {
    summary:
      "This service explains how TAAG may review a member request for a visa recommendation letter. It applies to documented cases only and does not give the association any authority over a visa decision.",
    purpose:
      "This route allows TAAG to assess whether a documented travel case is suitable for association recommendation support.",
    eligibility: [
      "The requesting agency should be a TAAG member or be able to show a legitimate association connection.",
      "The case should involve a genuine travel purpose supported by clear references.",
      "The file should be complete enough for the Secretariat to review responsibly.",
    ],
    limitations: [
      "TAAG does not issue visas, approve visas, or control embassy decisions.",
      "A recommendation letter is not automatic and may be declined if the record is incomplete or unsuitable.",
      "The letter can only be used for the purpose and file for which it was issued.",
    ],
    quickAnswers: [
      {
        question: "Who should use this service?",
        answer:
          "Member agencies with a genuine travel case and supporting records should use this service.",
      },
      {
        question: "What is the main document requirement?",
        answer:
          "A written request with travel purpose, agency connection, and supporting references is the starting requirement.",
      },
      {
        question: "What is the main limitation?",
        answer:
          "TAAG can support a request with a recommendation letter, but it cannot guarantee a visa outcome.",
      },
    ],
  },
  "customer-complain": {
    summary:
      "This service gives customers and agencies a documented route for travel-related complaints. TAAG uses it for first review and facilitation where the matter falls within association scope.",
    purpose:
      "This route helps TAAG receive complaints in a clear written form so the matter can be reviewed, clarified, or routed responsibly.",
    eligibility: [
      "The complaint should be connected to a travel-related service, booking, payment, refund, or communication matter.",
      "The complainant should be able to identify the agency, booking reference, or service record involved.",
      "The file should include a written chronology and any available supporting evidence.",
    ],
    limitations: [
      "TAAG does not guarantee refunds, settlements, or regulatory action.",
      "TAAG does not replace a court, regulator, or private contractual remedy.",
      "Complaints outside TAAG's scope may require another forum even if the complaint summary is submitted here.",
    ],
    quickAnswers: [
      {
        question: "Who should use this service?",
        answer:
          "Customers with a travel-related grievance and agencies responding to a documented complaint should use this service.",
      },
      {
        question: "What should be submitted first?",
        answer:
          "A short written chronology, the booking or agency reference, and the key supporting records should be submitted first.",
      },
      {
        question: "What is the main limitation?",
        answer:
          "TAAG can review and facilitate complaints within its role, but it cannot act as a court or regulator.",
      },
    ],
  },
  "airline-workshops-seminars": {
    summary:
      "This service explains how TAAG can support airline workshops and seminars for member agencies. It is intended for practical training and sector readiness, not event promotion.",
    purpose:
      "This route supports learning sessions that help agencies understand airline procedures, updates, and operational changes.",
    eligibility: [
      "The topic should address a real operational need, policy change, or training gap for member agencies.",
      "The session should have a defined audience and a practical learning outcome.",
      "Speakers, partners, or organisers should be able to explain the value of the session clearly.",
    ],
    limitations: [
      "TAAG should not frame this route as general event promotion without a clear training purpose.",
      "A workshop is less suitable when the topic is vague, outdated, or unrelated to member operations.",
      "Airline participation or external involvement should not be implied before coordination is confirmed.",
    ],
    quickAnswers: [
      {
        question: "Who should use this service?",
        answer:
          "Member agencies, office-bearers, and partners planning a practical training session should use this service.",
      },
      {
        question: "What should be prepared?",
        answer:
          "A topic scope, intended audience, and expected learning outcome should be prepared before the request is made.",
      },
      {
        question: "What is the main limitation?",
        answer:
          "The session should stay focused on useful training and should not be presented as a generic promotional event.",
      },
    ],
  },
  "airline-agreements": {
    summary:
      "This service explains how TAAG can support structured liaison with airlines when an issue affects members collectively. It is intended for shared trade concerns, not every private commercial dispute.",
    purpose:
      "This route helps TAAG frame and present collective airline-related concerns in a disciplined, association-level manner.",
    eligibility: [
      "The issue should affect multiple member agencies or have a broader trade impact.",
      "The matter should be documented clearly enough to support association-level dialogue.",
      "There should be a realistic reason why collective liaison is more useful than isolated follow-up.",
    ],
    limitations: [
      "TAAG does not negotiate every private commercial arrangement between an airline and a single agency.",
      "The service is not designed for isolated disputes that do not raise a wider trade concern.",
      "Any airline engagement depends on the quality of the record and the appropriateness of association involvement.",
    ],
    quickAnswers: [
      {
        question: "Who should use this service?",
        answer:
          "Members facing a recurring airline procedure issue that affects more than one agency should use this service.",
      },
      {
        question: "What should be prepared?",
        answer:
          "Examples, references, and a clear explanation of the collective issue should be prepared.",
      },
      {
        question: "What is the main limitation?",
        answer:
          "TAAG can support collective liaison, but it cannot promise a commercial result for every individual agency.",
      },
    ],
  },
  "trade-dispute-resolution": {
    summary:
      "This service explains how TAAG can support early, documented discussion in trade disputes. It is a facilitation route for clarification and settlement-minded communication, not formal arbitration.",
    purpose:
      "This route helps parties place a trade dispute clearly on record so first-level facilitation can be considered.",
    eligibility: [
      "The dispute should involve identifiable parties in the travel trade.",
      "The issue should be capable of being explained with documents, invoices, or correspondence.",
      "There should be a realistic prospect that disciplined communication may help clarify or settle the matter.",
    ],
    limitations: [
      "TAAG does not replace legal action, arbitration, or regulatory enforcement.",
      "The association can help structure communication but cannot create facts that the parties do not document.",
      "Urgent legal or regulatory issues may need outside professional advice even if TAAG first reviews the record.",
    ],
    quickAnswers: [
      {
        question: "Who should use this service?",
        answer:
          "Agencies, suppliers, or trade parties with a documented disagreement should use this service.",
      },
      {
        question: "What should be prepared?",
        answer:
          "A written statement of the dispute and the supporting records should be prepared first.",
      },
      {
        question: "What is the main limitation?",
        answer:
          "TAAG can facilitate a first discussion, but it is not a court or formal arbitrator.",
      },
    ],
  },
  "travel-agency-registration-process": {
    summary:
      "This service explains how TAAG can guide agencies in preparing a registration-ready file. It focuses on document order, business profile clarity, and review readiness before a formal approach to the relevant authority.",
    purpose:
      "This route helps a travel agency prepare a clear, organised file before registration or licensing review begins elsewhere.",
    eligibility: [
      "The route is suitable for new travel agencies planning formal registration.",
      "It also suits existing operators that need to regularise or improve their documents.",
      "Applicants should be ready to organise identity, office, ownership, and compliance records in a coherent file.",
    ],
    limitations: [
      "TAAG does not become the licensing or government approval authority through this service.",
      "A well-prepared file improves readiness but does not guarantee registration approval.",
      "Applicants remain responsible for the truth and consistency of the records they provide.",
    ],
    quickAnswers: [
      {
        question: "Who should use this service?",
        answer:
          "New agencies and regularising operators who need a review-ready registration file should use this service.",
      },
      {
        question: "What should be prepared?",
        answer:
          "Business identity records, office details, ownership information, and compliance documents should be prepared.",
      },
      {
        question: "What is the main limitation?",
        answer:
          "TAAG can guide file preparation, but it cannot itself approve the registration unless an official delegated role exists.",
      },
    ],
  },
};

export const membershipRouteGeoContent: Record<string, MembershipRouteGeoContent> = {
  "members-form": {
    summary:
      "This route is for preparing a structured TAAG agency information form. It helps the Secretariat understand the agency profile before full review begins.",
    purpose:
      "This route collects the core agency information TAAG needs for first review, file preparation, or record updating.",
    whoShouldUse: [
      "New agencies preparing their initial TAAG file",
      "Existing members updating core agency information",
      "Agencies regularising or improving their association record",
    ],
    limitations: [
      "Submitting the form does not by itself complete documentary verification.",
      "The Secretariat may still request supporting identity, registration, or licence records.",
      "Incomplete or inconsistent entries may delay further review.",
    ],
    quickAnswers: [
      {
        question: "Who should use this route?",
        answer:
          "Any agency preparing or updating its TAAG file should use the Members Form route.",
      },
      {
        question: "What does this route collect?",
        answer:
          "It collects core agency identity, contact, ownership, and business profile details.",
      },
      {
        question: "What is the main limitation?",
        answer:
          "The form organises the record, but it does not remove the need for documentary scrutiny.",
      },
    ],
  },
  "members-verification": {
    summary:
      "This route helps users check whether a member agency appears in TAAG's published verification reference. It supports standing checks but does not replace official office confirmation in every case.",
    purpose:
      "This route lets visitors search for a TAAG member record by agency name, membership ID, or phone number.",
    whoShouldUse: [
      "Existing members confirming how their standing appears in TAAG records",
      "Customers or stakeholders checking whether an agency appears in the verification view",
      "Secretariat users or agencies needing a quick membership-reference lookup",
    ],
    limitations: [
      "A website result may still require office confirmation for the latest standing.",
      "Search results depend on the reference details entered by the user.",
      "The public verification view is an aid to checking records, not a substitute for every formal office confirmation.",
    ],
    quickAnswers: [
      {
        question: "Who should use this route?",
        answer:
          "Members, customers, and stakeholders checking a TAAG membership reference should use this route.",
      },
      {
        question: "What information is needed?",
        answer:
          "Agency name, membership ID, or phone number can be used to search.",
      },
      {
        question: "What is the main limitation?",
        answer:
          "A search result may still require Secretariat confirmation if the record is under review or incomplete.",
      },
    ],
  },
  "apply-online": {
    summary:
      "This route gives agencies a structured online intake form for TAAG membership. It is intended to prepare a complete file before scrutiny and approval stages.",
    purpose:
      "This route helps an agency submit a membership application in a clear and organised form.",
    whoShouldUse: [
      "Travel agencies applying for TAAG membership",
      "Agencies ready to provide business, ownership, and supporting file details",
      "Applicants who want to organise their records before Secretariat scrutiny",
    ],
    limitations: [
      "An online submission does not grant membership by itself.",
      "Supporting documents and later scrutiny may still be required.",
      "Applications with gaps or inconsistencies may need clarification before review continues.",
    ],
    quickAnswers: [
      {
        question: "Who should use this route?",
        answer:
          "Travel agencies applying for TAAG membership should use the online application route.",
      },
      {
        question: "What does this route do?",
        answer:
          "It collects the main application details and supporting information needed for first review.",
      },
      {
        question: "What is the main limitation?",
        answer:
          "The online form is an intake route only and does not by itself approve membership.",
      },
    ],
  },
  "fee-structure": {
    summary:
      "This route explains TAAG membership fee categories and payment guidance. It helps agencies understand charges, timing, and where official confirmation is still required.",
    purpose:
      "This route shows how TAAG membership fee information is organised and what members should check before making payment.",
    whoShouldUse: [
      "Applicants preparing to pay membership-related charges",
      "Existing members checking fee categories or timing",
      "Agencies needing guidance before seeking official fee confirmation",
    ],
    limitations: [
      "Published website guidance does not replace the latest official circular or Secretariat instruction.",
      "Amounts, methods, or timing may change through official association notice.",
      "Payment alone does not settle every standing issue if other membership requirements remain open.",
    ],
    quickAnswers: [
      {
        question: "Who should use this route?",
        answer:
          "Applicants and members checking TAAG fee categories or payment guidance should use this route.",
      },
      {
        question: "What does this route explain?",
        answer:
          "It explains fee items, timing, policy notes, and the need for current official confirmation where necessary.",
      },
      {
        question: "What is the main limitation?",
        answer:
          "The website explains the structure, but the latest approved amount should still be confirmed through TAAG's official instruction.",
      },
    ],
  },
};
