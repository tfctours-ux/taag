"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import type { PublicationItem } from "@/lib/media-coverage";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  CalendarIcon,
  CloseIcon,
  DocumentIcon,
  GlobeIcon,
  MapPinIcon,
} from "@/src/components/ui/site-icons";

type MediaCoveragePublicationDossierProps = {
  publications: PublicationItem[];
  topicTitle: string;
  topicShortTitle?: string;
};

const dateFormatter = new Intl.DateTimeFormat("en-PK", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

function formatDate(date?: string) {
  if (!date) return null;

  return dateFormatter.format(new Date(`${date}T00:00:00`));
}

function formatLanguage(language: PublicationItem["language"]) {
  if (language === "en") return "English";
  if (language === "mixed") return "Mixed";

  return "Urdu";
}

function getPublicationCaption(
  publication: PublicationItem,
  topicTitle: string,
  topicShortTitle?: string,
) {
  return (
    publication.summaryEn ??
    publication.notes ??
    `${publication.publicationName} clipping preserving TAAG's ${(
      topicShortTitle ?? topicTitle
    ).toLowerCase()} coverage in the archive.`
  );
}

export function MediaCoveragePublicationDossier({
  publications,
  topicTitle,
  topicShortTitle,
}: MediaCoveragePublicationDossierProps) {
  const dialogTitleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }

      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % publications.length,
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + publications.length) % publications.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [activeIndex, publications.length]);

  const activePublication =
    activeIndex !== null ? publications[activeIndex] : null;
  const currentIndex = activeIndex ?? 0;

  return (
    <>
      <div className="grid gap-8">
        <section aria-labelledby="topic-gallery-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="site-tag">Publication gallery</p>
              <h2
                id="topic-gallery-heading"
                className="mt-3 font-display text-3xl font-semibold leading-tight text-brand-blue-deep sm:text-4xl"
              >
                Review the press clippings in a clean visual grid.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-slate-600">
              Each image opens into a focused viewer so the clipping can be
              examined without leaving the dossier page.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {publications.map((publication, index) => (
              <button
                key={publication.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group overflow-hidden rounded-[1.4rem] border border-brand-blue/10 bg-white text-left shadow-[0_20px_60px_-44px_rgba(7,44,84,0.5)] transition-transform duration-300 hover:-translate-y-1"
                aria-haspopup="dialog"
                aria-label={`Open ${publication.publicationName} clipping`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-brand-soft-blue/35">
                  <Image
                    src={publication.image}
                    alt={publication.alt}
                    fill
                    priority={index < 4}
                    sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 28vw, (min-width: 640px) 44vw, 100vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-blue-deep/80 via-brand-blue-deep/25 to-transparent p-4">
                    <p className="text-sm font-semibold text-white">
                      {publication.publicationName}
                    </p>
                    <p className="mt-1 text-xs text-slate-200">
                      {publication.city ?? publication.edition ?? "Press archive"}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section aria-labelledby="publication-records-heading">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="site-tag">Publication records</p>
              <h2
                id="publication-records-heading"
                className="mt-3 font-display text-3xl font-semibold leading-tight text-brand-blue-deep sm:text-4xl"
              >
                Each clipping is logged as an individual publication record.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-slate-600">
              The cards below preserve visible publication details and a concise
              dossier note for each archived clipping.
            </p>
          </div>

          <div className="mt-8 grid gap-5 xl:grid-cols-2">
            {publications.map((publication, index) => (
              <article
                key={publication.id}
                className="overflow-hidden rounded-[1.7rem] border border-brand-blue/10 bg-white shadow-[0_22px_70px_-48px_rgba(7,44,84,0.45)]"
              >
                <div className="grid gap-0 md:grid-cols-[0.92fr_1.08fr]">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="relative aspect-[4/5] overflow-hidden bg-brand-soft-blue/35"
                    aria-haspopup="dialog"
                    aria-label={`Open ${publication.publicationName} clipping`}
                  >
                    <Image
                      src={publication.image}
                      alt={publication.alt}
                      fill
                      sizes="(min-width: 1280px) 20vw, (min-width: 768px) 32vw, 100vw"
                      className="object-cover object-top"
                    />
                  </button>

                  <div className="flex flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                      <span className="rounded-full border border-brand-green/15 bg-brand-soft px-3 py-1 font-semibold tracking-[0.16em] text-brand-green uppercase">
                        {formatLanguage(publication.language)}
                      </span>
                      {publication.date ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-brand-blue/8 bg-slate-50 px-2.5 py-1">
                          <CalendarIcon className="h-3.5 w-3.5 text-brand-green" />
                          {formatDate(publication.date)}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-semibold leading-none text-brand-blue-deep">
                      {publication.publicationName}
                    </h3>

                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600">
                      {publication.city ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-brand-blue/8 bg-white px-2.5 py-1">
                          <MapPinIcon className="h-3.5 w-3.5 text-brand-blue" />
                          {publication.city}
                        </span>
                      ) : null}
                      {publication.edition ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-brand-blue/8 bg-white px-2.5 py-1">
                          <GlobeIcon className="h-3.5 w-3.5 text-brand-blue" />
                          {publication.edition}
                        </span>
                      ) : null}
                      <span className="inline-flex items-center gap-1 rounded-full border border-brand-blue/8 bg-white px-2.5 py-1">
                        <DocumentIcon className="h-3.5 w-3.5 text-brand-blue" />
                        Press clipping
                      </span>
                    </div>

                    <p className="mt-5 flex-1 text-sm leading-7 text-slate-700">
                      {getPublicationCaption(publication, topicTitle, topicShortTitle)}
                    </p>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue-deep transition-colors hover:text-brand-blue"
                        aria-haspopup="dialog"
                      >
                        Open clipping viewer
                        <ArrowRightIcon />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {activePublication ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/88 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby={dialogTitleId}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative grid max-h-[92vh] w-full max-w-7xl gap-4 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950 p-4 text-white shadow-2xl lg:grid-cols-[1.15fr_0.85fr] lg:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              ref={closeButtonRef}
              onClick={() => setActiveIndex(null)}
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/8 text-white transition hover:bg-white/14"
              aria-label="Close viewer"
            >
              <CloseIcon />
            </button>

            <div className="relative min-h-[55vh] overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-900">
              <Image
                src={activePublication.image}
                alt={activePublication.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-contain"
                priority
              />
            </div>

            <div className="flex flex-col rounded-[1.5rem] border border-white/10 bg-white/6 p-5 sm:p-6">
              <div className="pr-12">
                <p className="text-xs font-semibold tracking-[0.18em] text-emerald-300 uppercase">
                  Press dossier viewer
                </p>
                <h3
                  id={dialogTitleId}
                  className="mt-4 font-display text-4xl font-semibold leading-none text-white"
                >
                  {activePublication.publicationName}
                </h3>
                <p className="mt-4 text-base leading-8 text-slate-300">
                  {getPublicationCaption(
                    activePublication,
                    topicTitle,
                    topicShortTitle,
                  )}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-300">
                {activePublication.city ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/6 px-2.5 py-1">
                    <MapPinIcon className="h-3.5 w-3.5 text-emerald-300" />
                    {activePublication.city}
                  </span>
                ) : null}
                {activePublication.edition ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/6 px-2.5 py-1">
                    <GlobeIcon className="h-3.5 w-3.5 text-emerald-300" />
                    {activePublication.edition}
                  </span>
                ) : null}
                {activePublication.date ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/6 px-2.5 py-1">
                    <CalendarIcon className="h-3.5 w-3.5 text-emerald-300" />
                    {formatDate(activePublication.date)}
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/6 px-2.5 py-1">
                  <DocumentIcon className="h-3.5 w-3.5 text-emerald-300" />
                  {currentIndex + 1} of {publications.length}
                </span>
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-300">
                {activePublication.alt}
              </p>

              <div className="mt-auto flex items-center justify-between gap-3 pt-8">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (currentIndex - 1 + publications.length) %
                        publications.length,
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/12"
                >
                  <ArrowRightIcon className="rotate-180" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((currentIndex + 1) % publications.length)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/12"
                >
                  Next
                  <ArrowRightIcon />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-4 gap-2">
                {publications.map((publication, index) => (
                  <button
                    key={publication.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={index === currentIndex}
                    className={cn(
                      "relative aspect-[4/5] overflow-hidden rounded-[0.9rem] border transition",
                      index === currentIndex
                        ? "border-emerald-300 ring-2 ring-emerald-300/35"
                        : "border-white/10",
                    )}
                    aria-label={`View ${publication.publicationName}`}
                  >
                    <Image
                      src={publication.image}
                      alt={publication.alt}
                      fill
                      sizes="120px"
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
