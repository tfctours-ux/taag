"use client";

import { useId, useState, type FormEvent } from "react";
import type {
  OnlineApplicationFormConfig,
  StructuredFormField,
} from "@/lib/site-content";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ClipboardIcon,
  InfoIcon,
  ShieldIcon,
} from "@/src/components/ui/site-icons";

type OnlineApplicationFormProps = {
  config: OnlineApplicationFormConfig;
};

type SubmissionSummary = {
  agencyName: string;
  applicantName: string;
};

function ApplicationField({
  field,
  idPrefix,
}: {
  field: StructuredFormField;
  idPrefix: string;
}) {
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
  const isTextArea = field.kind === "textarea";
  const isSelect = field.kind === "select";

  return (
    <div className={isTextArea ? "md:col-span-2" : ""}>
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
        {isTextArea ? (
          <textarea
            {...sharedProps}
            className="field-textarea"
            placeholder={field.placeholder}
            rows={field.rows ?? 5}
          />
        ) : isSelect ? (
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

export function OnlineApplicationForm({ config }: OnlineApplicationFormProps) {
  const [submitted, setSubmitted] = useState<SubmissionSummary | null>(null);
  const formId = useId().replace(/:/g, "");
  const introId = `${formId}-intro`;
  const noteId = `${formId}-note`;
  const privacyId = config.privacyNote ? `${formId}-privacy` : undefined;
  const declarationHelpId = config.declarationHelp ? `${formId}-declaration-help` : undefined;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSubmitted({
      agencyName: String(data.get("agencyName") ?? "").trim(),
      applicantName: String(data.get("applicantName") ?? "").trim(),
    });
  }

  return (
    <div
      id="application-form"
      className="overflow-hidden rounded-[2rem] border border-brand-blue/10 bg-white shadow-sm"
    >
      <div className="border-b border-brand-blue/8 bg-brand-soft/40 px-6 py-8 sm:px-8 sm:py-9">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-brand-green"
          />
          <p className="text-xs font-semibold tracking-[0.16em] text-brand-green uppercase">
            {config.kicker ?? "Online application"}
          </p>
        </div>
        <h2 className="mt-4 font-display text-3xl font-bold leading-snug tracking-tight text-brand-blue-deep">
          {config.title}
        </h2>
        <p id={introId} className="mt-3 max-w-2xl text-sm leading-7 text-slate-700">
          {config.description}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div
            id={noteId}
            className="rounded-2xl border border-brand-blue/8 bg-white/80 px-4 py-4"
          >
            <div className="flex items-center gap-2 text-brand-blue">
              <InfoIcon className="h-4 w-4" />
              <p className="text-xs font-semibold tracking-[0.14em] uppercase">
                {config.noteTitle ?? "Submission note"}
              </p>
            </div>
            <p className="mt-2 text-xs leading-6 text-slate-700">{config.note}</p>
          </div>
          {config.privacyNote ? (
            <div
              id={privacyId}
              className="rounded-2xl border border-brand-green/12 bg-brand-soft/60 px-4 py-4"
            >
              <div className="flex items-center gap-2 text-brand-green">
                <ShieldIcon className="h-4 w-4" />
                <p className="text-xs font-semibold tracking-[0.14em] uppercase">
                  {config.privacyTitle ?? "Privacy note"}
                </p>
              </div>
              <p className="mt-2 text-xs leading-6 text-slate-700">
                {config.privacyNote}
              </p>
            </div>
          ) : null}
        </div>
      </div>

      <form
        className="px-6 py-8 sm:px-8 sm:py-9"
        onSubmit={handleSubmit}
        aria-describedby={[introId, noteId, privacyId].filter(Boolean).join(" ")}
      >
        <div className="space-y-6">
          {config.sections.map((section, index) => {
            const legendId = `${formId}-section-${index}`;

            return (
              <fieldset
                key={section.title}
                className="rounded-[1.75rem] border border-brand-blue/8 bg-slate-50/55 p-5 sm:p-6"
                aria-describedby={`${legendId}-description`}
              >
                <legend
                  id={legendId}
                  className="px-1 font-display text-xl font-bold leading-none tracking-tight text-brand-blue-deep"
                >
                  {section.title}
                </legend>
                <p
                  id={`${legendId}-description`}
                  className="mt-2.5 text-xs leading-6 text-slate-600"
                >
                  {section.description}
                </p>
                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  {section.fields.map((field) => (
                    <ApplicationField key={field.name} field={field} idPrefix={formId} />
                  ))}
                </div>
              </fieldset>
            );
          })}

          <fieldset className="rounded-[1.75rem] border border-brand-blue/8 bg-brand-soft-blue/30 p-5 sm:p-6">
            <legend className="px-1 font-display text-xl font-bold leading-none tracking-tight text-brand-blue-deep">
              Supporting documents
            </legend>
            <div className="mt-4 flex items-center gap-2 text-brand-blue">
              <ClipboardIcon className="h-4 w-4" />
              <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                Upload guidance
              </span>
            </div>
            <p className="mt-2.5 text-xs leading-6 text-slate-700">
              Use these document fields to organise the supporting records that
              belong with the application. Keep the cited documents available
              for review or submission when requested by the Secretariat.
            </p>
            <div className="mt-6 space-y-4">
              {config.uploadFields.map((field) => {
                const fieldId = `${formId}-${field.name}`;
                const helpId = `${fieldId}-help`;

                return (
                  <div
                    key={field.name}
                    className="rounded-2xl border border-brand-blue/8 bg-white p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex-1">
                        <label className="field-label" htmlFor={fieldId}>
                          {field.label}
                        </label>
                        {field.required ? (
                          <p className="field-required-note">Required document.</p>
                        ) : null}
                        <p className="mt-1.5 text-xs leading-6 text-slate-600">
                          {field.description}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "self-start rounded-full px-3 py-1 text-xs font-semibold",
                          field.required
                            ? "bg-brand-soft-blue text-brand-blue"
                            : "bg-slate-100 text-slate-600",
                        )}
                      >
                        {field.required ? "Required" : "Optional"}
                      </span>
                    </div>
                    <input
                      id={fieldId}
                      name={field.name}
                      type="file"
                      className="field-file mt-4"
                      accept={field.accept}
                      required={field.required}
                      aria-required={field.required ? "true" : undefined}
                      aria-describedby={helpId}
                    />
                    <p className="field-help mt-2" id={helpId}>
                      Files added here remain within this session until online
                      document submission is formally activated.
                    </p>
                  </div>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="rounded-[1.75rem] border border-brand-green/12 bg-brand-soft/50 p-5 sm:p-6">
            <legend className="px-1 font-display text-xl font-bold leading-none tracking-tight text-brand-blue-deep">
              Declaration
            </legend>
            <label
              htmlFor={`${formId}-declaration`}
              className="mt-5 flex cursor-pointer items-start gap-4 rounded-2xl border border-brand-green/12 bg-white px-4 py-4"
            >
              <input
                id={`${formId}-declaration`}
                name="declaration"
                type="checkbox"
                className="field-checkbox-input mt-0.5 shrink-0"
                required
                aria-required="true"
                aria-describedby={declarationHelpId}
              />
              <span className="text-sm leading-7 text-slate-700">
                {config.declarationLabel}
              </span>
            </label>
            {config.declarationHelp ? (
              <p className="field-help mt-3" id={declarationHelpId}>
                {config.declarationHelp}
              </p>
            ) : null}
          </fieldset>
        </div>

        {submitted ? (
          <div
            aria-live="polite"
            className="mt-6 flex items-start gap-4 rounded-2xl border border-brand-green/14 bg-brand-soft px-6 py-5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-green/15">
              <CheckCircleIcon className="text-brand-green" />
            </div>
            <div>
              <p className="text-sm font-semibold text-brand-blue-deep">
                {config.completionTitle}
              </p>
              <p className="mt-1.5 text-sm leading-7 text-slate-700">
                {config.completionText}
              </p>
              <p className="mt-2 text-xs text-slate-600">
                <span className="font-medium text-brand-blue-deep">Agency:</span>{" "}
                {submitted.agencyName || "-"}{" "}
                <span className="ml-3 font-medium text-brand-blue-deep">
                  Applicant:
                </span>{" "}
                {submitted.applicantName || "-"}
              </p>
            </div>
          </div>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <button type="submit" className="btn-primary inline-flex items-center gap-2">
            {config.submitLabel}
            <ArrowRightIcon />
          </button>
          {submitted ? (
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setSubmitted(null)}
            >
              Review or update details
            </button>
          ) : null}
        </div>
      </form>
    </div>
  );
}
