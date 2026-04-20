"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavigationChild, NavigationItem } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from "@/src/components/ui/site-icons";

type NavigationProps = {
  navigation: NavigationItem[];
};

function isItemActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DropdownItem({
  child,
  pathname,
  onNavigate,
}: {
  child: NavigationChild;
  pathname: string;
  onNavigate?: () => void;
}) {
  const active = isItemActive(pathname, child.href);

  return (
    <Link
      href={child.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-2.5 rounded-[1.1rem] px-3.5 py-2.5 text-[0.84rem] leading-[1.5] transition-colors duration-150",
        active
          ? "bg-brand-soft-blue/60 font-semibold text-brand-blue-deep"
          : "text-slate-600 hover:bg-slate-50 hover:text-brand-blue-deep",
      )}
    >
      {active && (
        <span aria-hidden="true" className="block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
      )}
      {!active && (
        <span aria-hidden="true" className="block h-1 w-1 shrink-0 rounded-full bg-slate-300" />
      )}
      {child.label}
    </Link>
  );
}

export function Navigation({ navigation }: NavigationProps) {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const desktopPanelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setMobileOpen(false);
        setOpenMobileGroup(null);
        setDesktopOpen(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setOpenMobileGroup(null);
        setDesktopOpen(null);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setMobileOpen(false);
      setOpenMobileGroup(null);
      setDesktopOpen(null);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  function focusFirstDesktopLink(itemHref: string) {
    const panel = desktopPanelRefs.current[itemHref];
    const firstLink = panel?.querySelector<HTMLAnchorElement>("a[href]");
    firstLink?.focus();
  }

  return (
    <div ref={rootRef} className="relative">
      <nav aria-label="Primary" className="hidden lg:block">
        <ul className="flex items-center gap-0.5" role="list">
          {navigation.map((item) => {
            const active = isItemActive(pathname, item.href);

            if (!item.children) {
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex items-center rounded-full px-3.5 py-2 text-[0.84rem] font-semibold tracking-[0.01em] transition-all duration-150",
                      active
                        ? "bg-brand-soft text-brand-blue-deep"
                        : "text-slate-600 hover:bg-slate-50 hover:text-brand-blue-deep",
                    )}
                  >
                    {item.label}
                    {active && (
                      <span aria-hidden="true" className="absolute inset-x-3 -bottom-[1.5px] h-[2px] rounded-full bg-brand-green" />
                    )}
                  </Link>
                </li>
              );
            }

            const isOpen = desktopOpen === item.href;
            const menuId = `desktop-menu-${item.href.replace(/\W+/g, "-")}`;

            return (
              <li
                key={item.href}
                className="relative"
                onMouseEnter={() => {
                  if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
                  setDesktopOpen(item.href);
                }}
                onMouseLeave={() => {
                  closeTimerRef.current = setTimeout(() => {
                    setDesktopOpen((current) => (current === item.href ? null : current));
                  }, 120);
                }}
                onFocus={() => setDesktopOpen(item.href)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setDesktopOpen((current) => (current === item.href ? null : current));
                  }
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={menuId}
                  aria-haspopup="true"
                  className={cn(
                    "relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.84rem] font-semibold tracking-[0.01em] transition-all duration-150",
                    active || isOpen
                      ? "bg-brand-soft text-brand-blue-deep"
                      : "text-slate-600 hover:bg-slate-50 hover:text-brand-blue-deep",
                  )}
                  onClick={() =>
                    setDesktopOpen((current) => (current === item.href ? null : item.href))
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key === "ArrowDown" ||
                      event.key === "Enter" ||
                      event.key === " "
                    ) {
                      event.preventDefault();
                      setDesktopOpen(item.href);
                      window.requestAnimationFrame(() => focusFirstDesktopLink(item.href));
                    }

                    if (event.key === "Escape") {
                      setDesktopOpen(null);
                    }
                  }}
                >
                  {item.label}
                  <ChevronDownIcon
                    className={cn("h-3.5 w-3.5 transition-transform duration-200", isOpen && "rotate-180")}
                  />
                  {active && (
                    <span aria-hidden="true" className="absolute inset-x-3 -bottom-[1.5px] h-[2px] rounded-full bg-brand-green" />
                  )}
                </button>

                {isOpen ? (
                  <div
                    id={menuId}
                    ref={(node) => {
                      desktopPanelRefs.current[item.href] = node;
                    }}
                    className="absolute left-0 top-full z-40 w-72 overflow-hidden rounded-[1.75rem] border border-brand-blue/10 bg-white shadow-[0_24px_60px_-20px_rgba(14,47,86,0.28)] backdrop-blur-xl"
                    aria-label={`${item.label} pages`}
                    onMouseEnter={() => {
                      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
                    }}
                    onMouseLeave={() => {
                      closeTimerRef.current = setTimeout(() => {
                        setDesktopOpen(null);
                      }, 80);
                    }}
                  >
                    <div aria-hidden="true" className="absolute -top-3 left-0 right-0 h-3" />
                    {/* Panel header */}
                    <div className="border-b border-brand-blue/6 bg-slate-50/80 px-4 py-3.5">
                      <Link
                        href={item.href}
                        className="flex items-center justify-between text-[0.82rem] font-bold tracking-[0.02em] text-brand-blue-deep transition-colors hover:text-brand-blue"
                        onClick={() => setDesktopOpen(null)}
                      >
                        <span>{item.label} overview</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    {/* Children */}
                    <div className="p-2.5 space-y-0.5">
                      {item.children.map((child) => (
                        <DropdownItem
                          key={child.href}
                          child={child}
                          pathname={pathname}
                          onNavigate={() => setDesktopOpen(null)}
                        />
                      ))}
                    </div>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="lg:hidden">
        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMobileOpen((value) => !value)}
          className={cn(
            "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors",
            mobileOpen
              ? "border-brand-blue/22 bg-brand-soft text-brand-blue-deep"
              : "border-brand-blue/12 bg-white text-brand-blue-deep hover:bg-brand-soft/60",
          )}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          {mobileOpen ? "Close" : "Menu"}
        </button>

        {mobileOpen ? (
          <div
            id="mobile-navigation"
            className="absolute right-0 top-full z-50 mt-2.5 w-[min(22rem,calc(100vw-1.5rem))] overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white shadow-[0_24px_60px_-20px_rgba(14,47,86,0.32)] backdrop-blur-xl"
          >
            <nav aria-label="Mobile" className="max-h-[min(72vh,40rem)] overflow-y-auto p-3">

              {/* Section label */}
              <div className="mb-2 px-3 py-1.5">
                <p className="text-[0.65rem] font-bold tracking-[0.22em] text-slate-400 uppercase">Navigation</p>
              </div>

              <div className="space-y-1.5">
                {navigation.map((item) => {
                  const active = isItemActive(pathname, item.href);

                  if (!item.children) {
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-2.5 rounded-[1.1rem] px-4 py-3 text-[0.9rem] font-semibold transition-colors duration-150",
                          active
                            ? "bg-brand-soft text-brand-blue-deep"
                            : "text-slate-700 hover:bg-slate-50 hover:text-brand-blue-deep",
                        )}
                        onClick={() => setMobileOpen(false)}
                      >
                        {active && (
                          <span aria-hidden="true" className="block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
                        )}
                        {item.label}
                      </Link>
                    );
                  }

                  const groupOpen = openMobileGroup === item.href;
                  const panelId = `mobile-group-${item.href.replace(/\W+/g, "-")}`;

                  return (
                    <div
                      key={item.href}
                      className="overflow-hidden rounded-[1.1rem] border border-brand-blue/8 bg-slate-50/60"
                    >
                      <div className="flex items-center justify-between gap-3 px-4 py-3">
                        <Link
                          href={item.href}
                          className={cn(
                            "min-w-0 text-[0.9rem] font-semibold transition-colors",
                            isItemActive(pathname, item.href) ? "text-brand-blue-deep" : "text-slate-700",
                          )}
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={groupOpen}
                          aria-controls={panelId}
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-150",
                            groupOpen
                              ? "border-brand-blue/20 bg-brand-soft-blue/60 text-brand-blue-deep"
                              : "border-brand-blue/10 bg-white text-brand-blue-deep hover:bg-slate-50",
                          )}
                          onClick={() =>
                            setOpenMobileGroup((current) =>
                              current === item.href ? null : item.href,
                            )
                          }
                        >
                          <ChevronDownIcon
                            className={cn("h-3.5 w-3.5 transition-transform duration-200", groupOpen && "rotate-180")}
                          />
                          <span className="sr-only">
                            {groupOpen ? "Collapse" : "Expand"} {item.label}
                          </span>
                        </button>
                      </div>

                      {groupOpen ? (
                        <div id={panelId} className="border-t border-brand-blue/6 px-2.5 pb-2.5 pt-2">
                          <Link
                            href={item.href}
                            className="mb-1.5 flex items-center justify-between rounded-[0.9rem] bg-white px-3.5 py-2.5 text-[0.84rem] font-bold text-brand-blue-deep shadow-sm transition-colors hover:bg-brand-soft/60"
                            onClick={() => setMobileOpen(false)}
                          >
                            {item.label} overview
                            <ArrowRightIcon className="h-3.5 w-3.5" />
                          </Link>
                          <div className="space-y-0.5">
                            {item.children.map((child) => (
                              <DropdownItem
                                key={child.href}
                                child={child}
                                pathname={pathname}
                                onNavigate={() => setMobileOpen(false)}
                              />
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {/* Contact CTA */}
              <div className="mt-3 border-t border-brand-blue/6 pt-3">
                <Link
                  href="/contact"
                  className="btn-primary flex w-full items-center justify-center gap-2 text-[0.9rem]"
                  onClick={() => setMobileOpen(false)}
                >
                  Contact Secretariat
                  <ArrowRightIcon />
                </Link>
              </div>
            </nav>
          </div>
        ) : null}
      </div>
    </div>
  );
}
