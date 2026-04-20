export type PublicationItem = {
  id: string;
  publicationName: string;
  edition?: string;
  city?: string;
  date?: string;
  language: "ur" | "en" | "mixed";
  image: string;
  alt: string;
  summaryUr?: string;
  summaryEn?: string;
  notes?: string;
};

export type MediaTopic = {
  slug: string;
  title: string;
  shortTitle?: string;
  date?: string;
  category: string;
  summary: string;
  summaryUr?: string;
  importance?: string;
  tags: string[];
  featuredImage?: string;
  publications: PublicationItem[];
};

type PublicationSeed = {
  publicationName: string;
  imageFile: string;
  edition?: string;
  city?: string;
  date?: string;
  language?: PublicationItem["language"];
  notes?: string;
};

type MediaTopicSeed = Omit<MediaTopic, "featuredImage" | "publications"> & {
  altFocus: string;
  featuredImageFile?: string;
  publications: PublicationSeed[];
};

// Store media coverage images at public/images/publications for new additions.
// Existing deployments may still serve older files through the same web path.
export const mediaCoverageImageBasePath = "/images/publications";

const buildImagePath = (imageFile: string) =>
  `${mediaCoverageImageBasePath}/${imageFile}`;

const getLanguageLabel = (language: PublicationItem["language"]) => {
  if (language === "en") return "English-language";
  if (language === "mixed") return "mixed-language";

  return "Urdu-language";
};

const createAltText = (seed: PublicationSeed, altFocus: string) => {
  const descriptors = [seed.publicationName];

  if (seed.edition) descriptors.push(`${seed.edition} edition`);
  if (seed.city) descriptors.push(seed.city);

  const context = descriptors.join(", ");
  const dateFragment = seed.date ? ` dated ${seed.date}` : "";

  return `${getLanguageLabel(seed.language ?? "ur")} newspaper clipping from ${context}, covering ${altFocus}${dateFragment}.`;
};

const createPublication = (
  topicDate: string | undefined,
  altFocus: string,
  seed: PublicationSeed,
): PublicationItem => ({
  id: seed.imageFile.replace(/\.jpg$/i, ""),
  publicationName: seed.publicationName,
  edition: seed.edition,
  city: seed.city,
  date: seed.date ?? topicDate,
  language: seed.language ?? "ur",
  image: buildImagePath(seed.imageFile),
  alt: createAltText(
    {
      ...seed,
      date: seed.date ?? topicDate,
    },
    altFocus,
  ),
  notes: seed.notes,
});

const createTopic = ({
  altFocus,
  featuredImageFile,
  publications,
  ...topic
}: MediaTopicSeed): MediaTopic => {
  const builtPublications = publications.map((publication) =>
    createPublication(topic.date, altFocus, publication),
  );

  return {
    ...topic,
    featuredImage: buildImagePath(
      featuredImageFile ?? publications[0]?.imageFile ?? "",
    ),
    publications: builtPublications,
  };
};

export const mediaCoverageTopics: MediaTopic[] = [
  createTopic({
    slug: "petroleum-pricing-statement",
    title: "TAAG statement on petroleum products pricing",
    shortTitle: "Petroleum pricing statement",
    date: "2026-04-07",
    category: "pricing-statement",
    summary:
      "This dossier groups newspaper coverage of TAAG's statement opposing the increase in petroleum product prices. Across the clippings, the association links the price rise with pressure on business activity, tourism, and the wider public.",
    importance:
      "The volume of coverage makes this one of the strongest statement-led entries in the TAAG press archive.",
    tags: [
      "taag",
      "media coverage",
      "petroleum prices",
      "petroleum products",
      "public statement",
      "consumer impact",
      "travel trade",
    ],
    altFocus:
      "TAAG's statement rejecting an increase in petroleum product prices and warning about the impact on business, tourism, and the public",
    publications: [
      {
        imageFile:
          "dunya-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Dunya",
      },
      {
        imageFile:
          "safar-e-aman-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Safar-e-Aman",
      },
      {
        imageFile:
          "samma-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Samma",
      },
      {
        imageFile:
          "aik-lahore-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Aik Lahore",
        city: "Lahore",
      },
      {
        imageFile:
          "pakistan-islamabad-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Pakistan",
        city: "Islamabad",
      },
      {
        imageFile:
          "pakistan-lahore-pfmc-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Pakistan",
        city: "Lahore",
        language: "mixed",
        notes:
          "The masthead includes PFMC branding alongside the publication name.",
      },
      {
        imageFile:
          "nawa-e-jamhoriat-gujranwala-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Nawa-e-Jamhoriat",
        city: "Gujranwala",
      },
      {
        imageFile:
          "geo-lahore-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Geo",
        city: "Lahore",
      },
      {
        imageFile:
          "jang-ikhbar-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Jang Ikhbar",
      },
      {
        imageFile:
          "express-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Express",
      },
      {
        imageFile:
          "awami-dunya-gujranwala-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Awami Dunya",
        city: "Gujranwala",
      },
      {
        imageFile:
          "sg-news-gujranwala-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "SG News",
        city: "Gujranwala",
      },
      {
        imageFile:
          "behchan-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Pehchan",
      },
      {
        imageFile:
          "sarparast-time-lahore-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Sarparast Time",
        city: "Lahore",
      },
      {
        imageFile:
          "the-daily-pakistan-lahore-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "The Daily Pakistan",
        city: "Lahore",
        language: "mixed",
      },
      {
        imageFile:
          "nawai-waqt-lahore-taag-petroleum-products-price-increase-rejected-2026-04-07.jpg",
        publicationName: "Nawai Waqt",
        city: "Lahore",
      },
    ],
  }),
  createTopic({
    slug: "china-southern-service-warning",
    title: "TAAG warning over China Southern Airlines service complaints",
    shortTitle: "China Southern warning",
    date: "2026-02-20",
    category: "consumer-advocacy",
    summary:
      "This dossier records newspaper coverage of TAAG's warning regarding China Southern Airlines service complaints. The reports describe passenger hardship, service disruption, and the need for corrective engagement with the airline.",
    importance:
      "This issue shows coordinated press attention around a consumer-facing service concern rather than a ceremonial association item.",
    tags: [
      "taag",
      "media coverage",
      "china southern airlines",
      "passenger complaints",
      "travel services",
      "consumer advocacy",
    ],
    altFocus:
      "TAAG's warning about poor China Southern Airlines service, passenger hardship, and the need for corrective action",
    publications: [
      {
        imageFile:
          "jang-ikhbar-taag-china-southern-airlines-poor-service-warning-2026-02-20.jpg",
        publicationName: "Jang Ikhbar",
      },
      {
        imageFile:
          "qanooni-bayan-taag-china-southern-airlines-poor-service-warning-2026-02-20.jpg",
        publicationName: "Qanooni Bayan",
        city: "Gujranwala",
      },
      {
        imageFile:
          "awaz-e-dianat-islamabad-taag-china-southern-airlines-poor-service-warning-2026-02-20.jpg",
        publicationName: "Awaz-e-Dianat",
        city: "Islamabad",
      },
      {
        imageFile:
          "muqaddam-news-taag-china-southern-airlines-poor-service-warning-2026-02-20.jpg",
        publicationName: "Muqaddam News",
      },
      {
        imageFile:
          "qanooni-riyasat-islamabad-taag-china-southern-airlines-poor-service-warning-2026-02-20.jpg",
        publicationName: "Qanooni Riyasat",
        city: "Islamabad",
      },
      {
        imageFile:
          "sajawal-news-taag-china-southern-airlines-poor-service-warning-2026-02-20.jpg",
        publicationName: "Sajawal News",
      },
    ],
  }),
  createTopic({
    slug: "travel-agents-blacklisting-opposition",
    title: "TAAG objection to blacklisting compliant travel agents",
    shortTitle: "Blacklisting opposition",
    date: "2026-02-24",
    category: "regulatory-advocacy",
    summary:
      "This coverage records TAAG's objection to the blacklisting of travel agents who have met legal requirements. The reports frame the matter as one of due process, lawful business activity, and fair treatment within the travel trade.",
    importance:
      "The spread of coverage shows that the association's position on regulatory treatment received wide regional pickup.",
    tags: [
      "taag",
      "media coverage",
      "blacklisting",
      "travel agents",
      "regulatory process",
      "due process",
      "licensed business",
    ],
    altFocus:
      "TAAG's position that travel agents meeting legal requirements should not be blacklisted and should be treated through documented due process",
    publications: [
      {
        imageFile:
          "ausaf-lahore-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "Ausaf",
        city: "Lahore",
      },
      {
        imageFile:
          "city-express-lahore-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "City Express",
        city: "Lahore",
      },
      {
        imageFile:
          "rightone-news-lahore-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "RightOne News",
        city: "Lahore",
      },
      {
        imageFile:
          "insaniyat-karachi-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "Insaniyat",
        city: "Karachi",
      },
      {
        imageFile:
          "naya-zamana-lahore-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "Naya Zamana",
        city: "Lahore",
      },
      {
        imageFile:
          "awami-dunya-gujranwala-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "Awami Dunya",
        city: "Gujranwala",
      },
      {
        imageFile:
          "akhbar-e-kamoke-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "Akhbar-e-Kamoke",
        city: "Kamoke",
      },
      {
        imageFile:
          "jang-awaz-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "Jang Awaz",
      },
      {
        imageFile:
          "superdawn-news-lahore-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "SuperDawn News",
        city: "Lahore",
      },
      {
        imageFile:
          "nawa-e-haqooq-karachi-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "Nawa-e-Haqooq",
        city: "Karachi",
      },
      {
        imageFile:
          "khabrain-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "Khabrain",
      },
      {
        imageFile:
          "nawai-waqt-lahore-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "Nawai Waqt",
        city: "Lahore",
      },
      {
        imageFile:
          "akhbar-e-kamoke-alt-scan-taag-travel-agents-blacklisting-opposition-2026-02-24.jpg",
        publicationName: "Akhbar-e-Kamoke",
        city: "Kamoke",
        notes:
          "Alternate scan of the same newspaper and issue carrying the same statement.",
      },
    ],
  }),
  createTopic({
    slug: "imam-bargah-blast-condemnation",
    title: "TAAG condemnation of the Khadija-tul-Kubra Imam Bargah attack",
    shortTitle: "Blast condemnation",
    date: "2026-02-10",
    category: "public-condolence",
    summary:
      "This dossier records TAAG's condemnation of the attack at Khadija-tul-Kubra Imam Bargah in Islamabad. The coverage presents the incident as an attack on human life, peace, religious harmony, and public order.",
    importance:
      "The breadth of newspaper pickup indicates that TAAG treated the incident as a serious public statement rather than an internal association notice.",
    tags: [
      "taag",
      "media coverage",
      "public statement",
      "imam bargah",
      "islamabad",
      "condemnation",
      "public safety",
    ],
    altFocus:
      "TAAG's condemnation of the Khadija-tul-Kubra Imam Bargah attack in Islamabad and its impact on peace, public safety, and social order",
    publications: [
      {
        imageFile:
          "press-line-gujranwala-taag-khadija-tul-kubra-imam-bargah-blast-condemnation-2026-02-10.jpg",
        publicationName: "Press Line",
        city: "Gujranwala",
      },
      {
        imageFile:
          "the-journalist-lahore-taag-khadija-tul-kubra-imam-bargah-blast-condemnation-2026-02-10.jpg",
        publicationName: "The Journalist",
        city: "Lahore",
      },
      {
        imageFile:
          "havey-report-lahore-taag-khadija-tul-kubra-imam-bargah-blast-condemnation-2026-02-10.jpg",
        publicationName: "Havey Report",
        city: "Lahore",
      },
      {
        imageFile:
          "gujranwala-voice-taag-khadija-tul-kubra-imam-bargah-blast-condemnation-2026-02-10.jpg",
        publicationName: "Gujranwala Voice",
        city: "Gujranwala",
      },
      {
        imageFile:
          "nawai-aik-lahore-taag-khadija-tul-kubra-imam-bargah-blast-condemnation-2026-02-10.jpg",
        publicationName: "Nawai Aik",
        city: "Lahore",
      },
      {
        imageFile:
          "divisional-time-gujranwala-taag-khadija-tul-kubra-imam-bargah-blast-condemnation-2026-02-10.jpg",
        publicationName: "Divisional Time",
        city: "Gujranwala",
      },
      {
        imageFile:
          "tashrihaat-gujranwala-taag-khadija-tul-kubra-imam-bargah-blast-condemnation-2026-02-10.jpg",
        publicationName: "Tashrihaat",
        city: "Gujranwala",
      },
      {
        imageFile:
          "behchan-taag-khadija-tul-kubra-imam-bargah-blast-condemnation-2026-02-10.jpg",
        publicationName: "Pehchan",
      },
      {
        imageFile:
          "jahantaab-lahore-taag-khadija-tul-kubra-imam-bargah-blast-condemnation-2026-02-10.jpg",
        publicationName: "Jahantaab",
        city: "Lahore",
      },
      {
        imageFile:
          "quwwat-taag-khadija-tul-kubra-imam-bargah-blast-condemnation-2026-02-10.jpg",
        publicationName: "Quwwat",
      },
    ],
  }),
  createTopic({
    slug: "sialkot-airport-fia-meeting",
    title: "TAAG delegation meeting with FIA officials at Sialkot Airport",
    shortTitle: "Sialkot Airport FIA meeting",
    date: "2026-02-07",
    category: "institutional-meeting",
    summary:
      "This topic groups coverage of a TAAG delegation meeting with FIA officials at Sialkot Airport. The reports indicate discussion of passenger difficulties, agency procedures, and operational coordination between the association and airport authorities.",
    importance:
      "The combination of text coverage and meeting photography makes this one of the archive's stronger examples of event-based institutional reporting.",
    tags: [
      "taag",
      "media coverage",
      "sialkot airport",
      "fia",
      "institutional meeting",
      "passenger issues",
      "travel agencies",
    ],
    altFocus:
      "TAAG's meeting with FIA officials at Sialkot Airport about passenger issues, agency procedures, and operational coordination",
    publications: [
      {
        imageFile:
          "aitikaf-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg",
        publicationName: "Aitikaf",
      },
      {
        imageFile:
          "jang-ikhbar-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg",
        publicationName: "Jang Ikhbar",
      },
      {
        imageFile:
          "mashriq-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg",
        publicationName: "Mashriq",
      },
      {
        imageFile:
          "nawa-e-jamhoriat-gujranwala-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg",
        publicationName: "Nawa-e-Jamhoriat",
        city: "Gujranwala",
      },
      {
        imageFile:
          "jang-ikhbar-alt-scan-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg",
        publicationName: "Jang Ikhbar",
        notes:
          "Alternate scan of the same publication coverage from the same date.",
      },
      {
        imageFile:
          "ghazi-de-rang-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg",
        publicationName: "Ghazi De Rang",
      },
      {
        imageFile:
          "sg-news-gujranwala-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg",
        publicationName: "SG News",
        city: "Gujranwala",
      },
      {
        imageFile:
          "dastan-lahore-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg",
        publicationName: "Dastan",
        city: "Lahore",
      },
      {
        imageFile:
          "safar-e-aman-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg",
        publicationName: "Safar-e-Aman",
      },
      {
        imageFile:
          "gujranwala-voice-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg",
        publicationName: "Gujranwala Voice",
        city: "Gujranwala",
      },
      {
        imageFile:
          "behchan-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg",
        publicationName: "Pehchan",
      },
      {
        imageFile:
          "fateh-jang-attock-taag-sialkot-airport-fia-officials-meeting-2026-02-07.jpg",
        publicationName: "Fateh Jang",
        city: "Attock",
      },
    ],
  }),
  createTopic({
    slug: "gujranwala-executive-body-meeting",
    title: "TAAG Gujranwala executive body meeting",
    shortTitle: "Executive body meeting",
    date: "2025-12-15",
    category: "association-governance",
    summary:
      "This topic records coverage of a TAAG executive body meeting in Gujranwala focused on organisational affairs, trade coordination, and future association planning.",
    importance:
      "This is a useful archive reference for TAAG governance and association administration, supported by both text coverage and meeting photography.",
    tags: [
      "taag",
      "media coverage",
      "executive body",
      "gujranwala",
      "association governance",
      "meeting",
    ],
    altFocus:
      "TAAG's Gujranwala executive body meeting focused on organizational affairs, trade coordination, and future planning",
    publications: [
      {
        imageFile:
          "jehan-pakistan-gujranwala-taag-gujranwala-executive-body-meeting-2025-12-15.jpg",
        publicationName: "Jehan Pakistan",
        city: "Gujranwala",
      },
      {
        imageFile:
          "gujranwala-times-taag-gujranwala-executive-body-meeting-2025-12-15.jpg",
        publicationName: "Gujranwala Times",
        city: "Gujranwala",
      },
      {
        imageFile:
          "saltanat-gujranwala-taag-gujranwala-executive-body-meeting-2025-12-15.jpg",
        publicationName: "Saltanat",
        city: "Gujranwala",
      },
      {
        imageFile:
          "public-power-lahore-taag-gujranwala-executive-body-meeting-2025-12-15.jpg",
        publicationName: "Public Power",
        city: "Lahore",
      },
      {
        imageFile:
          "abtak-lahore-taag-gujranwala-executive-body-meeting-2025-12-15.jpg",
        publicationName: "Abtak",
        city: "Lahore",
      },
      {
        imageFile:
          "behchan-taag-gujranwala-executive-body-meeting-2025-12-15.jpg",
        publicationName: "Pehchan",
      },
      {
        imageFile:
          "sarparast-time-gujranwala-taag-gujranwala-executive-body-meeting-2025-12-15.jpg",
        publicationName: "Sarparast Time",
        city: "Gujranwala",
      },
      {
        imageFile:
          "jiddat-lahore-taag-gujranwala-executive-body-meeting-2025-12-15.jpg",
        publicationName: "Jiddat",
        city: "Lahore",
      },
      {
        imageFile:
          "havey-report-lahore-taag-gujranwala-executive-body-meeting-2025-12-15.jpg",
        publicationName: "Havey Report",
        city: "Lahore",
      },
    ],
  }),
  createTopic({
    slug: "safe-city-gujranwala-visit",
    title: "TAAG visit to Safe City Gujranwala",
    shortTitle: "Safe City visit",
    date: "2025-11-24",
    category: "civic-engagement",
    summary:
      "This topic records coverage of TAAG's visit to Safe City Gujranwala, where the association reviewed digital monitoring, emergency response, and public-safety systems.",
    importance:
      "This is one of the strongest visual dossiers in the archive, supported by broad newspaper pickup across multiple mastheads.",
    tags: [
      "taag",
      "media coverage",
      "safe city",
      "gujranwala",
      "civic engagement",
      "public safety",
      "institutional visit",
    ],
    altFocus:
      "TAAG's visit to Safe City Gujranwala to review digital monitoring, emergency response, and public-safety systems",
    publications: [
      {
        imageFile:
          "saltanat-gujranwala-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Saltanat",
        city: "Gujranwala",
      },
      {
        imageFile:
          "jehan-pakistan-gujranwala-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Jehan Pakistan",
        city: "Gujranwala",
      },
      {
        imageFile:
          "education-forum-gujranwala-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Education Forum",
        city: "Gujranwala",
      },
      {
        imageFile:
          "saif-ul-akhbar-photo-layout-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Saif-ul-Akhbar",
        city: "Sialkot",
        notes:
          "Photo-led clipping layout that carries the same visit coverage from the same date.",
      },
      {
        imageFile:
          "nawai-waqt-lahore-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Nawai Waqt",
        city: "Lahore",
      },
      {
        imageFile:
          "multan-rang-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Multan Rang",
        city: "Multan",
      },
      {
        imageFile:
          "saif-ul-akhbar-article-layout-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Saif-ul-Akhbar",
        city: "Sialkot",
        notes:
          "Article-led layout from the same publication and same story cluster.",
      },
      {
        imageFile:
          "qamri-pakistan-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Qamri Pakistan",
        city: "Gujranwala",
        notes:
          "Publication title is inferred from the Urdu masthead and may need later confirmation.",
      },
      {
        imageFile:
          "nawa-e-jamhoriat-gujranwala-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Nawa-e-Jamhoriat",
        city: "Gujranwala",
      },
      {
        imageFile:
          "havey-report-lahore-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Havey Report",
        city: "Lahore",
      },
      {
        imageFile:
          "behchan-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Pehchan",
      },
      {
        imageFile:
          "tasveer-e-gujranwala-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Tasveer-e-Gujranwala",
        city: "Gujranwala",
      },
      {
        imageFile:
          "sitara-pakistan-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Sitara Pakistan",
        city: "Gujranwala",
        notes:
          "Publication title is inferred from the visible masthead and star branding.",
      },
      {
        imageFile:
          "gujranwala-voice-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Gujranwala Voice",
        city: "Gujranwala",
      },
      {
        imageFile:
          "first-action-gujranwala-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "1st Action",
        city: "Gujranwala",
        language: "mixed",
      },
      {
        imageFile:
          "shanakhat-lahore-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Shanakhat",
        city: "Lahore",
      },
      {
        imageFile:
          "public-power-lahore-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Public Power",
        city: "Lahore",
      },
      {
        imageFile:
          "awami-dunya-gujranwala-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Awami Dunya",
        city: "Gujranwala",
      },
      {
        imageFile:
          "under-world-lahore-taag-safe-city-gujranwala-visit-2025-11-24.jpg",
        publicationName: "Under World",
        city: "Lahore",
      },
    ],
  }),
  createTopic({
    slug: "iran-attack-on-qatar-condemnation",
    title: "TAAG condemnation of the Iran attack on Qatar",
    shortTitle: "Iran attack on Qatar statement",
    date: "2025-09-12",
    category: "international-affairs-statement",
    summary:
      "This topic groups September 2025 coverage in which TAAG condemns the attack on Qatar and describes it as a threat to regional peace, sovereignty, and public safety.",
    importance:
      "The dossier shows that the TAAG press archive also preserves statements made on wider public issues beyond routine trade procedure.",
    tags: [
      "taag",
      "media coverage",
      "qatar",
      "iran",
      "regional peace",
      "public statement",
      "international affairs",
    ],
    altFocus:
      "TAAG's condemnation of the Iran attack on Qatar as a threat to peace, sovereignty, and regional stability",
    publications: [
      {
        imageFile:
          "gujranwala-voice-taag-iran-attack-on-qatar-condemnation-2025-09-12.jpg",
        publicationName: "Gujranwala Voice",
        city: "Gujranwala",
      },
      {
        imageFile:
          "gujranwala-times-taag-iran-attack-on-qatar-condemnation-2025-09-12.jpg",
        publicationName: "Gujranwala Times",
        city: "Gujranwala",
      },
      {
        imageFile:
          "nawa-e-jamhoriat-gujranwala-taag-iran-attack-on-qatar-condemnation-2025-09-12.jpg",
        publicationName: "Nawa-e-Jamhoriat",
        city: "Gujranwala",
      },
      {
        imageFile:
          "saltanat-gujranwala-taag-iran-attack-on-qatar-condemnation-2025-09-12.jpg",
        publicationName: "Saltanat",
        city: "Gujranwala",
      },
      {
        imageFile:
          "lahore-rang-lahore-taag-iran-attack-on-qatar-condemnation-2025-09-12.jpg",
        publicationName: "Lahore Rang",
        city: "Lahore",
      },
      {
        imageFile:
          "behchan-taag-iran-attack-on-qatar-condemnation-2025-09-12.jpg",
        publicationName: "Pehchan",
      },
      {
        imageFile:
          "aman-lahore-taag-iran-attack-on-qatar-condemnation-2025-09-12.jpg",
        publicationName: "Aman",
        city: "Lahore",
        notes:
          "The printed date is not fully clear in the clipping, but it aligns with the matching statement set.",
      },
      {
        imageFile:
          "nawai-waqt-lahore-taag-iran-attack-on-qatar-condemnation-2025-09-12.jpg",
        publicationName: "Nawai Waqt",
        city: "Lahore",
      },
    ],
  }),
  createTopic({
    slug: "khatm-e-nabuwwat-and-national-defence-statement",
    title: "TAAG statement on Khatm-e-Nabuwwat and national defence",
    shortTitle: "National solidarity statement",
    date: "2025-09-26",
    category: "values-and-solidarity-statement",
    summary:
      "This topic gathers newspaper clippings carrying a TAAG statement on Khatm-e-Nabuwwat and national defence. The coverage presents the statement as a message of values and solidarity published across multiple newspapers.",
    importance:
      "Although narrower than the archive's larger dossiers, this set shows how one association statement circulated through multiple mastheads and publication dates.",
    tags: [
      "taag",
      "media coverage",
      "khatm-e-nabuwwat",
      "national defence",
      "public statement",
      "solidarity",
    ],
    altFocus:
      "TAAG's statement on Khatm-e-Nabuwwat and national defence themes carried in multiple newspapers",
    publications: [
      {
        imageFile:
          "nawai-jang-islamabad-taag-khatm-e-nabuwwat-and-national-defence-statement-2025-09-26.jpg",
        publicationName: "Nawai Jang",
        city: "Islamabad",
      },
      {
        imageFile:
          "nawai-jang-lahore-taag-khatm-e-nabuwwat-and-national-defence-statement-2025-09-26.jpg",
        publicationName: "Nawai Jang",
        city: "Lahore",
      },
      {
        imageFile:
          "quwwat-taag-khatm-e-nabuwwat-and-national-defence-statement-2025-09-27.jpg",
        publicationName: "Quwwat",
        date: "2025-09-27",
        notes:
          "The statement appears again in the following day's edition of a different paper.",
      },
    ],
  }),
];

export const mediaCoveragePublications: PublicationItem[] =
  mediaCoverageTopics.flatMap((topic) => topic.publications);

export const mediaCoverageTopicBySlug: Record<string, MediaTopic> =
  Object.fromEntries(
    mediaCoverageTopics.map((topic) => [topic.slug, topic]),
  ) as Record<string, MediaTopic>;

export const featuredMediaTopicSlugs = [
  "petroleum-pricing-statement",
  "travel-agents-blacklisting-opposition",
  "china-southern-service-warning",
] as const;

export function getAllMediaTopics() {
  return mediaCoverageTopics;
}

export function getMediaTopicBySlug(slug: string) {
  return mediaCoverageTopicBySlug[slug];
}

export function getFeaturedMediaTopics(limit = 3) {
  const featured = featuredMediaTopicSlugs
    .map((slug) => mediaCoverageTopicBySlug[slug])
    .filter((topic): topic is MediaTopic => Boolean(topic));

  if (featured.length >= limit) {
    return featured.slice(0, limit);
  }

  const remainingTopics = mediaCoverageTopics.filter(
    (topic) => !featuredMediaTopicSlugs.includes(topic.slug as (typeof featuredMediaTopicSlugs)[number]),
  );

  return [...featured, ...remainingTopics].slice(0, limit);
}

export function getAllMediaPublications() {
  return mediaCoveragePublications;
}

export function getMediaTopicPublicationReferences(
  topic: MediaTopic,
  limit = 6,
) {
  return Array.from(
    new Set(topic.publications.map((publication) => publication.publicationName)),
  ).slice(0, limit);
}

export function getMediaCoverageTopic(slug: string) {
  return getMediaTopicBySlug(slug);
}
