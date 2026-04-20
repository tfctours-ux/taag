"use client";

import { useState } from "react";
import type { FAQItem } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import { MinusIcon, PlusIcon } from "@/src/components/ui/site-icons";

type FaqListProps = {
  items: FAQItem[];
  className?: string;
};

export function FaqList({ items, className }: FaqListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={cn("grid gap-3", className)} role="list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const answerId = `faq-answer-${index}`;

        return (
          <div
            key={item.question}
            role="listitem"
            className={cn(
              "overflow-hidden rounded-2xl border transition-shadow duration-200",
              isOpen
                ? "border-brand-blue/16 bg-white shadow-md"
                : "border-brand-blue/8 bg-white/80 shadow-sm hover:border-brand-blue/14 hover:shadow",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={answerId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full cursor-pointer items-center justify-between gap-5 px-6 py-5 text-left"
            >
                <span
                  className={cn(
                  "font-display text-[1.08rem] font-semibold leading-[1.35] tracking-[-0.015em] transition-colors duration-150 sm:text-[1.15rem]",
                  isOpen ? "text-brand-blue-deep" : "text-slate-800",
                )}
              >
                {item.question}
              </span>

              {/* Animated +/− icon */}
              <span
                aria-hidden="true"
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-150",
                  isOpen
                    ? "border-brand-blue/20 bg-brand-soft text-brand-blue"
                    : "border-brand-blue/10 bg-slate-50 text-slate-500",
                )}
              >
                {isOpen ? <MinusIcon /> : <PlusIcon />}
              </span>
            </button>

            {/* Answer — animated open/close via grid trick */}
            <div
              id={answerId}
              className={cn(
                "grid transition-all duration-200",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <div className="border-t border-brand-blue/8 px-6 py-5">
                  <p className="text-[0.95rem] leading-[1.8] text-slate-600">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
