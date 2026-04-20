import type { ComponentPropsWithoutRef, ComponentType, JSX } from "react";
import {
  ArchiveBoxXMarkIcon as HeroArchiveBoxXMarkIcon,
  ArrowRightIcon as HeroArrowRightIcon,
  ArrowTopRightOnSquareIcon as HeroArrowTopRightOnSquareIcon,
  Bars3Icon as HeroBars3Icon,
  BriefcaseIcon as HeroBriefcaseIcon,
  BuildingOffice2Icon as HeroBuildingOffice2Icon,
  CalendarDaysIcon as HeroCalendarDaysIcon,
  ChatBubbleLeftRightIcon as HeroChatBubbleLeftRightIcon,
  CheckBadgeIcon as HeroCheckBadgeIcon,
  CheckCircleIcon as HeroCheckCircleIcon,
  CheckIcon as HeroCheckIcon,
  ChevronDownIcon as HeroChevronDownIcon,
  ClipboardDocumentListIcon as HeroClipboardDocumentListIcon,
  ClockIcon as HeroClockIcon,
  DocumentMagnifyingGlassIcon as HeroDocumentMagnifyingGlassIcon,
  DocumentTextIcon as HeroDocumentTextIcon,
  EnvelopeIcon as HeroEnvelopeIcon,
  ExclamationTriangleIcon as HeroExclamationTriangleIcon,
  GlobeAltIcon as HeroGlobeAltIcon,
  HomeIcon as HeroHomeIcon,
  InformationCircleIcon as HeroInformationCircleIcon,
  MagnifyingGlassIcon as HeroMagnifyingGlassIcon,
  MapPinIcon as HeroMapPinIcon,
  MegaphoneIcon as HeroMegaphoneIcon,
  MinusSmallIcon as HeroMinusSmallIcon,
  PhoneIcon as HeroPhoneIcon,
  PhotoIcon as HeroPhotoIcon,
  PlusIcon as HeroPlusIcon,
  ScaleIcon as HeroScaleIcon,
  ShieldCheckIcon as HeroShieldCheckIcon,
  UserGroupIcon as HeroUserGroupIcon,
  UsersIcon as HeroUsersIcon,
  XMarkIcon as HeroXMarkIcon,
} from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";

export type SiteIconProps = ComponentPropsWithoutRef<"svg">;
export type SiteIconComponent = (props: SiteIconProps) => JSX.Element;

type HeroIconComponent = ComponentType<ComponentPropsWithoutRef<"svg">>;

function createSiteIcon(
  Icon: HeroIconComponent,
  defaultClassName = "h-5 w-5",
): SiteIconComponent {
  return function SiteIcon({
    className,
    "aria-hidden": ariaHidden,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    focusable,
    ...props
  }: SiteIconProps) {
    const isLabelled = Boolean(ariaLabel || ariaLabelledBy);

    return (
      <Icon
        aria-hidden={ariaHidden ?? (isLabelled ? undefined : true)}
        className={cn("shrink-0", defaultClassName, className)}
        focusable={focusable ?? "false"}
        {...props}
      />
    );
  };
}

function includesAny(value: string, patterns: string[]) {
  const normalized = value.toLowerCase();
  return patterns.some((pattern) => normalized.includes(pattern));
}

function resolveIcon(
  value: string,
  entries: Array<{ patterns: string[]; icon: SiteIconKey }>,
  fallback: SiteIconKey,
) {
  return entries.find((entry) => includesAny(value, entry.patterns))?.icon ?? fallback;
}

export const ArrowRightIcon = createSiteIcon(HeroArrowRightIcon, "h-4 w-4");
export const ExternalLinkIcon = createSiteIcon(
  HeroArrowTopRightOnSquareIcon,
  "h-4 w-4",
);
export const ArchiveBoxXMarkIcon = createSiteIcon(
  HeroArchiveBoxXMarkIcon,
  "h-5 w-5",
);
export const BuildingIcon = createSiteIcon(HeroBuildingOffice2Icon, "h-5 w-5");
export const BriefcaseIcon = createSiteIcon(HeroBriefcaseIcon, "h-5 w-5");
export const CalendarIcon = createSiteIcon(HeroCalendarDaysIcon, "h-5 w-5");
export const ChatIcon = createSiteIcon(HeroChatBubbleLeftRightIcon, "h-5 w-5");
export const CheckBadgeIcon = createSiteIcon(HeroCheckBadgeIcon, "h-5 w-5");
export const CheckCircleIcon = createSiteIcon(HeroCheckCircleIcon, "h-5 w-5");
export const CheckIcon = createSiteIcon(HeroCheckIcon, "h-4 w-4");
export const ChevronDownIcon = createSiteIcon(HeroChevronDownIcon, "h-4 w-4");
export const ClipboardIcon = createSiteIcon(
  HeroClipboardDocumentListIcon,
  "h-5 w-5",
);
export const ClockIcon = createSiteIcon(HeroClockIcon, "h-5 w-5");
export const CloseIcon = createSiteIcon(HeroXMarkIcon, "h-4 w-4");
export const DocumentSearchIcon = createSiteIcon(
  HeroDocumentMagnifyingGlassIcon,
  "h-5 w-5",
);
export const DocumentIcon = createSiteIcon(HeroDocumentTextIcon, "h-5 w-5");
export const EmailIcon = createSiteIcon(HeroEnvelopeIcon, "h-5 w-5");
export const ExclamationIcon = createSiteIcon(
  HeroExclamationTriangleIcon,
  "h-5 w-5",
);
export const GlobeIcon = createSiteIcon(HeroGlobeAltIcon, "h-5 w-5");
export const HomeIcon = createSiteIcon(HeroHomeIcon, "h-5 w-5");
export const InfoIcon = createSiteIcon(HeroInformationCircleIcon, "h-5 w-5");
export const MapPinIcon = createSiteIcon(HeroMapPinIcon, "h-4 w-4");
export const MegaphoneIcon = createSiteIcon(HeroMegaphoneIcon, "h-5 w-5");
export const MenuIcon = createSiteIcon(HeroBars3Icon, "h-4 w-4");
export const MinusIcon = createSiteIcon(HeroMinusSmallIcon, "h-4 w-4");
export const PhoneIcon = createSiteIcon(HeroPhoneIcon, "h-5 w-5");
export const PhotoIcon = createSiteIcon(HeroPhotoIcon, "h-5 w-5");
export const PlusIcon = createSiteIcon(HeroPlusIcon, "h-4 w-4");
export const ScaleIcon = createSiteIcon(HeroScaleIcon, "h-5 w-5");
export const SearchIcon = createSiteIcon(HeroMagnifyingGlassIcon, "h-4 w-4");
export const ShieldIcon = createSiteIcon(HeroShieldCheckIcon, "h-5 w-5");
export const UserGroupIcon = createSiteIcon(HeroUserGroupIcon, "h-5 w-5");
export const UsersIcon = createSiteIcon(HeroUsersIcon, "h-5 w-5");

export const siteIcons = {
  archiveBoxXMark: ArchiveBoxXMarkIcon,
  arrowRight: ArrowRightIcon,
  briefcase: BriefcaseIcon,
  building: BuildingIcon,
  calendar: CalendarIcon,
  chat: ChatIcon,
  check: CheckIcon,
  checkBadge: CheckBadgeIcon,
  checkCircle: CheckCircleIcon,
  clipboard: ClipboardIcon,
  clock: ClockIcon,
  document: DocumentIcon,
  documentSearch: DocumentSearchIcon,
  email: EmailIcon,
  exclamation: ExclamationIcon,
  externalLink: ExternalLinkIcon,
  globe: GlobeIcon,
  home: HomeIcon,
  info: InfoIcon,
  mapPin: MapPinIcon,
  megaphone: MegaphoneIcon,
  phone: PhoneIcon,
  scale: ScaleIcon,
  shield: ShieldIcon,
  userGroup: UserGroupIcon,
  users: UsersIcon,
} as const;

export type SiteIconKey = keyof typeof siteIcons;

export function getContactInfoIcon(
  label: string,
  title: string,
  href?: string,
) {
  return resolveIcon(
    `${label} ${title} ${href ?? ""}`,
    [
      { patterns: ["office", "secretariat", "location"], icon: "building" },
      { patterns: ["working", "meeting", "coordination"], icon: "clock" },
      { patterns: ["correspondence", "enquiry", "message"], icon: "email" },
      { patterns: ["governance", "leadership", "office-bearer"], icon: "shield" },
      { patterns: ["committee", "representation", "member"], icon: "userGroup" },
      { patterns: ["complaint"], icon: "exclamation" },
      { patterns: ["service"], icon: "briefcase" },
      { patterns: ["public"], icon: "megaphone" },
    ],
    "info",
  );
}

export function getContactMethodIcon(label: string) {
  return resolveIcon(
    label,
    [
      { patterns: ["website"], icon: "globe" },
      { patterns: ["email"], icon: "email" },
      { patterns: ["location"], icon: "mapPin" },
      { patterns: ["phone"], icon: "phone" },
      { patterns: ["social"], icon: "chat" },
    ],
    "info",
  );
}

export function getAvailabilityIcon(label: string) {
  return resolveIcon(
    label,
    [
      { patterns: ["availability", "working"], icon: "clock" },
      { patterns: ["meeting"], icon: "calendar" },
      { patterns: ["written", "enquiries"], icon: "email" },
    ],
    "info",
  );
}

export function getMembershipBenefitIcon(title: string) {
  return resolveIcon(
    title,
    [
      { patterns: ["identity", "standing"], icon: "checkBadge" },
      { patterns: ["service routes", "verification"], icon: "clipboard" },
      { patterns: ["notices", "coordination"], icon: "megaphone" },
      { patterns: ["conduct", "confidence"], icon: "shield" },
    ],
    "checkBadge",
  );
}

export function getTrustBadgeIcon(title: string) {
  return resolveIcon(
    title,
    [
      { patterns: ["official"], icon: "shield" },
      { patterns: ["gujranwala", "based"], icon: "mapPin" },
      { patterns: ["membership"], icon: "userGroup" },
      { patterns: ["public", "guidance"], icon: "megaphone" },
      { patterns: ["complaint"], icon: "exclamation" },
      { patterns: ["coordination", "industry"], icon: "briefcase" },
    ],
    "checkBadge",
  );
}

export function getMembershipRouteIcon(title: string, href: string) {
  return resolveIcon(
    `${title} ${href}`,
    [
      { patterns: ["verification"], icon: "documentSearch" },
      { patterns: ["apply"], icon: "clipboard" },
      { patterns: ["fee"], icon: "document" },
      { patterns: ["form"], icon: "document" },
    ],
    "userGroup",
  );
}

export function getServiceRouteIcon(title: string, href: string) {
  return resolveIcon(
    `${title} ${href}`,
    [
      { patterns: ["complain", "complaint"], icon: "exclamation" },
      { patterns: ["registration"], icon: "clipboard" },
      { patterns: ["agreement", "dispute"], icon: "scale" },
      { patterns: ["seminar", "workshop"], icon: "users" },
      { patterns: ["recommendation"], icon: "document" },
    ],
    "briefcase",
  );
}

export function getNoticeIcon(label: string, title: string, href?: string) {
  return resolveIcon(
    `${label} ${title} ${href ?? ""}`,
    [
      { patterns: ["notice", "announcement", "archive"], icon: "megaphone" },
      { patterns: ["guidance"], icon: "clipboard" },
      { patterns: ["queries"], icon: "chat" },
      { patterns: ["date", "schedule"], icon: "calendar" },
    ],
    "info",
  );
}

export function getSupportRoleIcon(title: string) {
  return resolveIcon(
    title,
    [
      { patterns: ["facilitation", "coordination"], icon: "briefcase" },
      { patterns: ["authority"], icon: "shield" },
      { patterns: ["records", "written"], icon: "clipboard" },
    ],
    "info",
  );
}

export function getHighlightIcon(value: string) {
  return resolveIcon(
    value,
    [
      { patterns: ["gujranwala", "pakistan"], icon: "mapPin" },
      { patterns: ["email"], icon: "email" },
      { patterns: ["website", ".com", ".pk"], icon: "globe" },
      { patterns: ["process", "framework"], icon: "clipboard" },
      { patterns: ["eligibility", "participation"], icon: "userGroup" },
      { patterns: ["notice", "archive"], icon: "megaphone" },
      { patterns: ["recommendation", "complaint", "coordination"], icon: "briefcase" },
    ],
    "checkBadge",
  );
}
