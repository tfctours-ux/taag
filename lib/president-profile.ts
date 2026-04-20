import type { MediaTopic } from "@/lib/media-coverage";
import { getMediaCoverageTopic } from "@/lib/media-coverage";
import { taagLeadershipPortrait } from "@/lib/taag-visuals";

export type PresidentPressProfile = {
  displayName: string;
  role: string;
  leadershipSummary: string;
  advocacySummary: string;
  representationSummary: string;
  nameStatusNote?: string;
  profileImage: string;
  profileImageAlt: string;
  profileImageCaption: string;
  focusAreas: Array<{
    title: string;
    description: string;
  }>;
  featuredTopicSlugs: string[];
  featuredTopics: MediaTopic[];
};

const featuredTopicSlugs = [
  "petroleum-pricing-statement",
  "travel-agents-blacklisting-opposition",
  "china-southern-service-warning",
];

const featuredTopics = featuredTopicSlugs
  .map((slug) => getMediaCoverageTopic(slug))
  .filter((topic): topic is MediaTopic => Boolean(topic));

export const presidentPressProfile: PresidentPressProfile = {
  displayName: "Office of the President",
  role: "President, Travel Agencies Association Gujranwala",
  leadershipSummary:
    "The president's office represents TAAG through orderly leadership, visible association presence, and disciplined public communication on trade-facing issues. This page presents the office as part of TAAG's institutional structure rather than as a personal profile.",
  advocacySummary:
    "Across the current media archive, the president's public role is reflected through issue-based statements, association objections, and representation in matters affecting travel agencies, passengers, and the wider public interest.",
  representationSummary:
    "This profile connects the president's office to TAAG's public record by linking leadership visibility with grouped media coverage, documented statements, and association representation activity.",
  nameStatusNote:
    "The public profile is currently presented through the office title because an official website notice naming the office-holder has not yet been published in this repository.",
  profileImage: taagLeadershipPortrait.src,
  profileImageAlt: taagLeadershipPortrait.alt,
  profileImageCaption: taagLeadershipPortrait.description ?? "",
  focusAreas: [
    {
      title: "Public representation",
      description:
        "The president's office helps frame TAAG's public position on issues that affect the travel trade, passengers, and lawful business activity.",
    },
    {
      title: "Issue-based advocacy",
      description:
        "The media record shows representation through statements on pricing, regulatory treatment, service quality, and other trade-facing concerns rather than personal publicity.",
    },
    {
      title: "Institutional continuity",
      description:
        "The role is exercised within TAAG's wider structure of office-bearers, executive coordination, and Secretariat-backed communication.",
    },
  ],
  featuredTopicSlugs,
  featuredTopics,
};
