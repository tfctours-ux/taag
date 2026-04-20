"use client";

import { useId, useState, type FormEvent } from "react";
import type { StructuredFormConfig, StructuredFormField } from "@/lib/site-content";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  InfoIcon,
  ShieldIcon,
} from "@/src/components/ui/site-icons";

type StructuredFormProps = {
  config: StructuredFormConfig;
};

type FieldRendererProps = {
  field: StructuredFormField;
  idPrefix: string;
};

function FieldRenderer({ field, idPrefix }: FieldRendererProps) {
  const fieldId = `${idPrefix}-${field.name}`;
  const helpId = field.helpText ? `${fieldId}-help` : undefined;
  const requiredId = field.required ? `${fieldId}-required` : undefined;
  const describedBy = [helpId, requiredId].filter(Boolean).join(" ") || undefined;
  const sharedProps = {
    id: fieldId,
    name: field.name,
    required: field.required,
    "aria-required": field.required ? "true" : undefined,
    "aria-describedby": describedBy,
    autoComplete: field.autoComplete,
  } as const;

  return (
    <div
      className={cn(
        field.kind === "textarea" || field.kind === "file" ? "md:col-span-2" : "",
      )}
    >
      <label className="field-label" htmlFor={fieldId}>
        {field.label}
        {field.required ? (
          <span aria-hidden="true" className="ml-1 text-brand-blue/50">
            *
          </span>
        ) : null}
      </label>
      {field.required ? (
        <p className="field-required-note" id={requiredId}>
          Required field.
        </p>
      ) : null}
      <div className="mt-2">
        {field.kind === "textarea" ? (
          <textarea
            {...sharedProps}
            className="field-textarea"
            placeholder={field.placeholder}
            rows={field.rows ?? 5}
          />
        ) : field.kind === "select" ? (
          <select
            {...sharedProps}
            className="field-select"
            defaultValue=""
          >
            <option value="" disabled>
              Select an option
            </option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : field.kind === "file" ? (
          <input
            {...sharedProps}
            type="file"
            className="field-file"
            accept={field.accept}
          />
        ) : (
          <input
            {...sharedProps}
            type={field.kind ?? "text"}
            className="field-input"
            placeholder={field.placeholder}
            inputMode={field.inputMode}
            pattern={field.pattern}
            min={field.min}
            max={field.max}
          />
        )}
      </div>
      {field.helpText ? (
        <p className="field-help mt-2" id={helpId}>
          {field.helpText}
        </p>
      ) : null}
    </div>
  );
}

export function StructuredForm({ config }: StructuredFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const formId = useId().replace(/:/g, "");
  const introId = `${formId}-intro`;
  const noteId = `${formId}-note`;
  const privacyId = config.privacyNote ? `${formId}-privacy` : undefined;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="overflow-hidden rounded-[2.25rem] border border-brand-blue/10 bg-white shadow-[0_40px_100px_-60px_rgba(7,44,84,0.28)]">

      {/* Header band */}
      <div className="relative overflow-hidden border-b border-brand-blue/8 bg-white px-7 py-8 sm:px-9 sm:py-9">
        <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-44 w-44 rounded-full bg-brand-soft-blue/50 blur-[60px]" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-soft px-3.5 py-1.5">
            <span aria-hidden="true" className="block h-1.5 w-1.5 rounded-full bg-brand-green" />
            <p className="text-[0.67rem] font-bold tracking-[0.22em] text-brand-green uppercase">
              {config.kicker ?? "Interactive intake"}
            </p>
          </div>
          <h3 className="mt-5 font-display text-[1.8rem] font-bold leading-[1.08] tracking-[-0.022em] text-brand-blue-deep">
            {config.title}
          </h3>
          <p id={introId} className="mt-3 max-w-2xl text-[0.96rem] leading-[1.82] text-slate-600">
            {config.description}
          </p>
        </div>
      </div>

      {/* Form body */}
      <form
        className="px-7 py-8 sm:px-9 sm:py-9"
        onSubmit={handleSubmit}
        aria-describedby={[introId, noteId, privacyId].filter(Boolean).join(" ")}
      >
        <div className="grid gap-5 md:grid-cols-2">
          {config.fields.map((field) => (
            <FieldRenderer key={field.name} field={field} idPrefix={formId} />
          ))}
        </div>

        {/* Notice cards */}
        <div className={cn("mt-6 grid gap-3", config.privacyNote ? "lg:grid-cols-2" : "")}>
          <div
            id={noteId}
            className="flex gap-3.5 rounded-[1.2rem] border border-brand-blue/8 bg-slate-50/80 px-4 py-4"
          >
            <InfoIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
            <div>
              <p className="text-[0.67rem] font-bold tracking-[0.2em] text-brand-blue uppercase">
                {config.noteTitle ?? "Integration note"}
              </p>
              <p className="mt-1.5 text-[0.86rem] leading-[1.72] text-slate-700">{config.note}</p>
            </div>
          </div>
          {config.privacyNote ? (
            <div
              id={privacyId}
              className="flex gap-3.5 rounded-[1.2rem] border border-brand-green/14 bg-brand-soft/60 px-4 py-4"
            >
              <ShieldIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
              <div>
                <p className="text-[0.67rem] font-bold tracking-[0.2em] text-brand-green uppercase">
                  {config.privacyTitle ?? "Privacy note"}
                </p>
                <p className="mt-1.5 text-[0.86rem] leading-[1.72] text-slate-700">
                  {config.privacyNote}
                </p>
              </div>
            </div>
          ) : null}
        </div>

        {/* Success state */}
        {submitted ? (
          <div
            aria-live="polite"
            className="mt-6 flex items-start gap-4 rounded-[1.2rem] border border-brand-green/16 bg-brand-soft px-5 py-5"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-green/15">
              <CheckCircleIcon className="text-brand-green" />
            </div>
            <div>
              <p className="text-[0.96rem] font-bold text-brand-blue-deep">{config.completionTitle}</p>
              <p className="mt-1.5 text-[0.93rem] leading-[1.8] text-slate-600">{config.completionText}</p>
            </div>
          </div>
        ) : null}

        {/* Submit */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button type="submit" className="btn-primary inline-flex items-center gap-2">
            {config.submitLabel}
            <ArrowRightIcon />
          </button>
        </div>
      </form>
    </div>
  );
}
