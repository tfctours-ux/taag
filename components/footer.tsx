import Image from "next/image";
import Link from "next/link";
import { PageContainer } from "@/components/page-container";
import type { NavigationItem } from "@/lib/site-content";
import {
  associationName,
  contactChecklist,
  locationLine,
} from "@/lib/site-content";

type FooterProps = {
  navigation: NavigationItem[];
};

export function Footer({ navigation }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const membershipLinks =
    navigation.find((item) => item.label === "Membership")?.children ?? [];
  const serviceLinks =
    navigation.find((item) => item.label === "Services")?.children ?? [];

  return (
    <footer className="border-t border-brand-blue/10 bg-slate-950 text-white">
      {/* Main grid */}
      <PageContainer className="grid gap-14 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        {/* Left - brand + secretariat card */}
        <div className="space-y-7">
          {/* Brand */}
          <div className="flex items-start gap-4">
            <div className="shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-3">
              <Image
                src="/brand/taag-logo-light.webp"
                alt="TAAG footer emblem"
                width={68}
                height={68}
                sizes="68px"
              />
            </div>
            <div>
              <p className="font-display text-[1.75rem] font-bold leading-[1.06] tracking-[-0.022em] text-white">
                {associationName}
              </p>
              <p className="mt-2.5 max-w-md text-[0.93rem] leading-[1.82] text-slate-400">
                A formal digital presence for membership guidance, structured
                service communication, professional coordination, and the
                public-facing identity of the travel trade in Gujranwala.
              </p>
            </div>
          </div>

          {/* Secretariat card */}
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/8 bg-white/4 px-6 py-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-brand-green/10 blur-[50px]"
            />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/7 px-3 py-1">
                <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <p className="text-[0.66rem] font-bold tracking-[0.22em] text-emerald-300 uppercase">
                  Secretariat guidance
                </p>
              </div>
              <p className="mt-4 text-[0.93rem] leading-[1.78] text-slate-300">{locationLine}</p>
              <ul className="mt-5 space-y-2" role="list">
                {contactChecklist.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-[1.1rem] border border-white/7 bg-white/4 px-4 py-3"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-emerald-400/25 bg-emerald-400/12 text-[0.6rem] font-bold text-emerald-300"
                    >
                      {i + 1}
                    </span>
                    <span className="text-[0.88rem] leading-[1.72] text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right - link columns */}
        <div className="grid gap-10 sm:grid-cols-3">
          <FooterColumn
            title="Main pages"
            links={navigation
              .filter((item) => item.label !== "Membership" && item.label !== "Services")
              .map((item) => ({ href: item.href, label: item.label }))}
            ariaLabel="Footer main pages"
          />
          <FooterColumn
            title="Membership"
            links={[
              { href: "/membership", label: "Overview", emphasized: true },
              ...membershipLinks.map((item) => ({ href: item.href, label: item.label })),
            ]}
            ariaLabel="Footer membership pages"
          />
          <FooterColumn
            title="Services"
            links={[
              { href: "/services", label: "Overview", emphasized: true },
              ...serviceLinks.map((item) => ({ href: item.href, label: item.label })),
            ]}
            ariaLabel="Footer services pages"
          />
        </div>
      </PageContainer>

      {/* Bottom bar */}
      <div className="border-t border-white/6">
        <PageContainer className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.78rem] text-slate-500">
            &copy; {currentYear} {associationName}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="block h-1 w-1 rounded-full bg-emerald-400/50" />
            <p className="text-[0.78rem] tracking-[0.06em] text-slate-500">
              Official institutional website - TAAG
            </p>
          </div>
        </PageContainer>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  ariaLabel,
}: {
  title: string;
  links: Array<{ href: string; label: string; emphasized?: boolean }>;
  ariaLabel: string;
}) {
  return (
    <div>
      <p className="text-[0.66rem] font-bold tracking-[0.24em] text-emerald-300/80 uppercase">
        {title}
      </p>
      <nav aria-label={ariaLabel} className="mt-5 flex flex-col gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={
              link.emphasized
                ? "text-[0.9rem] font-semibold leading-[1.65] text-slate-200 transition-colors duration-150 hover:text-white"
                : "text-[0.9rem] leading-[1.65] text-slate-500 transition-colors duration-150 hover:text-slate-200"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
