"use client";

import Image from "next/image";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { PageContainer } from "@/components/page-container";
import { MapPinIcon } from "@/src/components/ui/site-icons";
import type { NavigationItem } from "@/lib/site-content";
import {
  associationName,
  associationShortName,
  locationLine,
  topBarMessage,
} from "@/lib/site-content";

type HeaderProps = {
  navigation: NavigationItem[];
};

export function Header({ navigation }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="border-b border-white/6 bg-slate-950">
        <PageContainer className="flex items-center justify-between gap-4 py-2">
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <p className="text-[0.67rem] font-bold tracking-[0.22em] text-emerald-300/90 uppercase">
              {topBarMessage}
            </p>
          </div>
          <div className="flex items-center gap-1.5 text-slate-400">
            <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-emerald-400/70" />
            <p className="text-[0.72rem] leading-5 tracking-[0.04em] text-slate-400">
              {locationLine}
            </p>
          </div>
        </PageContainer>
      </div>

      {/* Nav bar */}
      <div className="border-b border-brand-blue/8 bg-white/92 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_1px_0_0_rgba(14,47,86,0.06)]">
        <PageContainer className="relative flex items-center justify-between gap-4 py-3 sm:gap-6 sm:py-3.5">
          {/* Logo */}
          <Link href="/" className="group flex min-w-0 items-center gap-3.5 rounded-2xl">
            <div className="overflow-hidden rounded-2xl border border-brand-blue/12 bg-gradient-to-b from-white to-slate-50/80 p-2 shadow-sm ring-1 ring-inset ring-white/60 transition-all duration-200 group-hover:border-brand-blue/20 group-hover:shadow-md">
              <Image
                src="/brand/taag-logo.webp"
                alt="TAAG official logo"
                width={48}
                height={48}
                priority
                sizes="48px"
                className="block"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display text-[1.4rem] font-bold leading-[0.95] tracking-[-0.024em] text-brand-blue-deep transition-colors duration-150 group-hover:text-brand-blue sm:text-[1.62rem]">
                {associationShortName}
              </p>
              <p className="mt-1 hidden text-[0.72rem] leading-[1.4] tracking-[0.04em] text-slate-500 sm:block sm:max-w-[18rem]">
                {associationName}
              </p>
            </div>
          </Link>

          {/* Nav only - no duplicate contact button */}
          <Navigation navigation={navigation} />
        </PageContainer>
      </div>
    </header>
  );
}
