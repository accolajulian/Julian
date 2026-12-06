"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CallBooking } from "@/components/CallBooking";
import { CustomSelect } from "@/components/CustomSelect";
import { SongField } from "@/components/SongField";
import { MARKETING_BUNDLES, MUSIC_VIDEO_BUNDLES, bundleLabel } from "@/lib/bundles";
import { inquiryForms, validateField, validateInquiry, type FieldDef, type InquiryType } from "@/lib/inquiry";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

const SERVER_MESSAGES: Record<string, string> = {
  not_configured:
    "Our inquiry form isn’t accepting submissions yet, so your message was not sent. Please reach out to us on social media in the meantime.",
  delivery_failed: "We couldn’t deliver your message just now. Please try again in a few minutes.",
  validation: "Please check the highlighted fields and try again.",
};

export function InquiryForm({
  type,
  successNote,
  calLink,
  uploadsEnabled = false,
}: {
  type: InquiryType;
  successNote: string;
  /** Cal.com link (e.g. "ccola/intro-call"). When set, the visitor books the call right after sending. */
  calLink?: string;
  /** Show the "Upload file" option on the song field (needs a Vercel Blob store). */
  uploadsEnabled?: boolean;
}) {
  const { fields } = inquiryForms[type];
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f.name, ""])),
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const successRef = useRef<HTMLHeadingElement>(null);

  // Arriving from a bundle card ("Choose Signature") preselects that bundle.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("bundle");
    if (!id) return;
    const field = fields.find((f) => f.name === "bundle");
    const bundle = [...MUSIC_VIDEO_BUNDLES, ...MARKETING_BUNDLES].find((b) => b.id === id);
    if (!field || !bundle || !field.options?.includes(bundleLabel(bundle))) return;
    setValues((v) => (v.bundle ? v : { ...v, bundle: bundleLabel(bundle) }));
  }, [fields]);

  // Bring the confirmation into view and move focus to it for screen readers.
  useEffect(() => {
    if (status.kind !== "success" || !successRef.current) return;
    const heading = successRef.current;
    heading.focus({ preventScroll: true });
    const top = heading.getBoundingClientRect().top + window.scrollY - 140;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }, [status.kind]);

  function update(field: FieldDef, value: string) {
    setValues((v) => ({ ...v, [field.name]: value }));
    if (touched[field.name] || errors[field.name]) {
      const error = validateField(field, value);
      setErrors((e) => {
        const next = { ...e };
        if (error) next[field.name] = error;
        else delete next[field.name];
        return next;
      });
    }
  }

  function blur(field: FieldDef) {
    setTouched((t) => ({ ...t, [field.name]: true }));
    const error = validateField(field, values[field.name]);
    setErrors((e) => {
      const next = { ...e };
      if (error) next[field.name] = error;
      else delete next[field.name];
      return next;
    });
  }

  function focusFirstError(errs: Record<string, string>) {
    const first = fields.find((f) => errs[f.name]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "submitting") return;

    const { errors: clientErrors } = validateInquiry(type, values);
    setErrors(clientErrors);
    setTouched(Object.fromEntries(fields.map((f) => [f.name, true])));
    if (Object.keys(clientErrors).length > 0) {
      setStatus({ kind: "error", message: SERVER_MESSAGES.validation });
      focusFirstError(clientErrors);
      return;
    }

    const honeypot = (formRef.current?.elements.namedItem("company_url") as HTMLInputElement | null)?.value ?? "";

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, data: { ...values, company_url: honeypot } }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        fields?: Record<string, string>;
      };

      if (res.ok && json.ok) {
        setStatus({ kind: "success" });
        return;
      }
      if (json.fields) {
        setErrors(json.fields);
        focusFirstError(json.fields);
      }
      setStatus({
        kind: "error",
        message: SERVER_MESSAGES[json.error ?? ""] ?? SERVER_MESSAGES.delivery_failed,
      });
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn’t reach the server. Please check your connection and try again.",
      });
    }
  }

  if (status.kind === "success") {
    const notes = values.bundle ? `Bundle: ${values.bundle}` : "";
    return (
      <div className="form-success" role="status" aria-live="polite">
        <h2 ref={successRef} tabIndex={-1}>
          Thank you. Your inquiry has been sent.
        </h2>
        <span className="form-success__check" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {calLink ? (
          <>
            <div className="form-success__next">
              <p className="form-success__step">Next step</p>
              <h3>Pick a time for a quick call.</h3>
              <p>Only the times we’re free are shown. Choose one that works for you and it’s booked: no back and forth.</p>
            </div>
            <CallBooking calLink={calLink} name={values.name ?? ""} email={values.email ?? ""} notes={notes} />
          </>
        ) : (
          <p>{successNote}</p>
        )}
        <Link href="/" className="text-link">
          Back to home
        </Link>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;

  return (
    <form ref={formRef} className="inquiry-form" noValidate onSubmit={onSubmit}>
      <p className="inquiry-form__note">
        Fields marked <span aria-hidden="true">*</span>
        <span className="visually-hidden">with an asterisk</span> are required.
      </p>

      <div className="inquiry-form__grid">
        {fields.map((field) => {
          const id = `${type}-${field.name}`;
          const error = errors[field.name];
          const describedBy = [field.hint ? `${id}-hint` : null, error ? `${id}-error` : null]
            .filter(Boolean)
            .join(" ");
          const common = {
            id,
            name: field.name,
            value: values[field.name],
            required: field.required,
            maxLength: field.maxLength,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": describedBy || undefined,
            onBlur: () => blur(field),
          } as const;

          const hint =
            field.kind === "song" && !uploadsEnabled
              ? "Paste a link to the track. Unreleased is fine."
              : field.hint;

          return (
            <div key={field.name} className={`field${field.wide ? " field--wide" : ""}${error ? " has-error" : ""}`}>
              <label id={`${id}-label`} htmlFor={id} className="field__label">
                {field.label}
                {field.required ? (
                  <span className="field__req" aria-hidden="true">
                    *
                  </span>
                ) : (
                  <span className="field__optional">Optional</span>
                )}
              </label>

              {field.kind === "textarea" ? (
                <textarea
                  {...common}
                  rows={5}
                  placeholder={field.placeholder}
                  onChange={(e) => update(field, e.target.value)}
                />
              ) : field.kind === "select" ? (
                <CustomSelect
                  id={id}
                  labelId={`${id}-label`}
                  name={field.name}
                  value={values[field.name]}
                  options={field.options ?? []}
                  invalid={Boolean(error)}
                  describedBy={describedBy || undefined}
                  onChange={(v) => update(field, v)}
                  onBlur={() => blur(field)}
                />
              ) : field.kind === "song" ? (
                <SongField
                  id={id}
                  name={field.name}
                  value={values[field.name]}
                  placeholder={field.placeholder}
                  invalid={Boolean(error)}
                  describedBy={describedBy || undefined}
                  uploadsEnabled={uploadsEnabled}
                  onChange={(v) => update(field, v)}
                  onBlur={() => blur(field)}
                />
              ) : (
                <input
                  {...common}
                  type={field.kind === "url" ? "text" : field.kind}
                  inputMode={field.kind === "email" ? "email" : field.kind === "tel" ? "tel" : undefined}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  onChange={(e) => update(field, e.target.value)}
                />
              )}

              {hint ? (
                <p id={`${id}-hint`} className="field__hint">
                  {hint}
                </p>
              ) : null}
              {error ? (
                <p id={`${id}-error`} className="field__error">
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}

        {/* Honeypot — hidden from people and assistive tech; bots tend to fill it. */}
        <div className="hp" aria-hidden="true">
          <label htmlFor={`${type}-company_url`}>Leave this field empty</label>
          <input id={`${type}-company_url`} name="company_url" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="inquiry-form__footer">
        <div aria-live="assertive" className="inquiry-form__status">
          {status.kind === "error" ? (
            <p className="form-alert" role="alert">
              {status.message}
              {errorCount > 0 && status.message === SERVER_MESSAGES.validation
                ? ` (${errorCount} ${errorCount === 1 ? "field needs" : "fields need"} attention.)`
                : ""}
            </p>
          ) : null}
        </div>
        <button type="submit" className="button button--red" disabled={status.kind === "submitting"}>
          <span>{status.kind === "submitting" ? "Sending…" : "Send inquiry"}</span>
        </button>
      </div>
    </form>
  );
}
