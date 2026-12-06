/**
 * Inquiry form definitions — shared by the browser (instant validation)
 * and the server (/api/inquiry re-validates everything it receives).
 */

import { AD_SPEND_NOTE, MARKETING_BUNDLES, MUSIC_VIDEO_BUNDLES, bundleOptions } from "./bundles";

export type InquiryType = "music-video" | "business";

export type FieldKind = "text" | "email" | "tel" | "url" | "textarea" | "select" | "song";

export type FieldDef = {
  name: string;
  label: string;
  kind: FieldKind;
  required: boolean;
  placeholder?: string;
  hint?: string;
  autoComplete?: string;
  options?: readonly string[];
  maxLength: number;
  /** Spans the full row on wider screens. */
  wide?: boolean;
};

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1 month",
  "1-3 months",
  "3+ months",
  "Not sure yet",
] as const;

/** Money the client pays Meta directly for the ads to run. */
export const AD_SPEND_OPTIONS = [
  "Under $300 / month",
  "$300-$1,000 / month",
  "$1,000-$3,000 / month",
  "$3,000+ / month",
  "Not sure yet",
] as const;

export const inquiryForms: Record<InquiryType, { title: string; fields: FieldDef[] }> = {
  "music-video": {
    title: "Music Video Inquiry",
    fields: [
      { name: "name", label: "Name", kind: "text", required: true, autoComplete: "name", maxLength: 120 },
      { name: "email", label: "Email address", kind: "email", required: true, autoComplete: "email", maxLength: 200 },
      { name: "artistName", label: "Artist or stage name", kind: "text", required: true, maxLength: 120 },
      {
        name: "location",
        label: "Where are you located?",
        kind: "text",
        required: true,
        autoComplete: "address-level2",
        placeholder: "City and state, or where you’d like to shoot",
        hint: "We confirm the location before we schedule anything.",
        maxLength: 200,
      },
      {
        name: "links",
        label: "Social media or music links",
        kind: "text",
        required: false,
        placeholder: "Instagram, Spotify, YouTube…",
        maxLength: 500,
      },
      {
        name: "song",
        label: "Your song",
        kind: "song",
        required: true,
        placeholder: "Paste a link: Untitled, Dropbox, Google Drive, SoundCloud…",
        hint: "Paste a link, or upload an MP3 or WAV (up to 50 MB). Unreleased is fine.",
        maxLength: 1000,
        wide: true,
      },
      {
        name: "description",
        label: "Project description",
        kind: "textarea",
        required: true,
        placeholder: "Tell us about the song, the vision, and any ideas you already have.",
        maxLength: 5000,
        wide: true,
      },
      {
        name: "timeline",
        label: "Estimated project timeline",
        kind: "select",
        required: true,
        options: TIMELINE_OPTIONS,
        maxLength: 60,
      },
      {
        name: "bundle",
        label: "Bundle",
        kind: "select",
        required: true,
        options: bundleOptions(MUSIC_VIDEO_BUNDLES),
        hint: "Music videos start at $300.",
        maxLength: 80,
      },
    ],
  },
  business: {
    title: "Business Inquiry",
    fields: [
      { name: "name", label: "Name", kind: "text", required: true, autoComplete: "name", maxLength: 120 },
      {
        name: "businessName",
        label: "Business name",
        kind: "text",
        required: true,
        autoComplete: "organization",
        maxLength: 160,
      },
      { name: "email", label: "Email address", kind: "email", required: true, autoComplete: "email", maxLength: 200 },
      { name: "phone", label: "Phone number", kind: "tel", required: false, autoComplete: "tel", maxLength: 40 },
      {
        name: "website",
        label: "Website or social media link",
        kind: "text",
        required: false,
        autoComplete: "url",
        placeholder: "yourbusiness.com or @handle",
        maxLength: 300,
      },
      {
        name: "businessType",
        label: "Type of business",
        kind: "text",
        required: true,
        placeholder: "e.g. restaurant, salon, real estate, e-commerce",
        maxLength: 160,
      },
      {
        name: "location",
        label: "Where is your business located?",
        kind: "text",
        required: true,
        autoComplete: "street-address",
        placeholder: "Business address, or city and state",
        hint: "We confirm the location before we schedule anything.",
        maxLength: 200,
      },
      {
        name: "bundle",
        label: "Bundle",
        kind: "select",
        required: true,
        options: bundleOptions(MARKETING_BUNDLES),
        hint: AD_SPEND_NOTE,
        maxLength: 80,
      },
      {
        name: "adSpend",
        label: "Monthly ad budget",
        kind: "select",
        required: true,
        options: AD_SPEND_OPTIONS,
        hint: "Paid directly to Meta to run your ads. This is separate from our fee.",
        maxLength: 60,
      },
      {
        name: "goals",
        label: "What are you looking to achieve?",
        kind: "textarea",
        required: true,
        placeholder: "More customers, a product launch, stronger brand presence…",
        maxLength: 3000,
        wide: true,
      },
      {
        name: "details",
        label: "Additional project details",
        kind: "textarea",
        required: false,
        maxLength: 5000,
        wide: true,
      },
    ],
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{7,}$/;

export function validateField(field: FieldDef, rawValue: unknown): string | null {
  const value = typeof rawValue === "string" ? rawValue.trim() : "";

  if (!value) {
    if (!field.required) return null;
    if (field.kind === "select") return `Please choose your ${field.label.toLowerCase()}.`;
    if (field.kind === "song") return "Please add your song: paste a link or upload the file.";
    if (field.kind === "textarea" && field.label.endsWith("?")) return "Please tell us a little about this.";
    return `Please enter your ${field.label.toLowerCase()}.`;
  }
  if (value.length > field.maxLength) {
    return `Please keep this under ${field.maxLength} characters.`;
  }
  if (field.kind === "email" && !EMAIL_RE.test(value)) {
    return "Please enter a valid email address, like name@example.com.";
  }
  if (field.kind === "tel" && !PHONE_RE.test(value)) {
    return "Please enter a valid phone number.";
  }
  if (field.kind === "select" && field.options && !field.options.includes(value)) {
    return "Please choose an option.";
  }
  return null;
}

export function validateInquiry(
  type: InquiryType,
  data: Record<string, unknown>,
): { values: Record<string, string>; errors: Record<string, string> } {
  const values: Record<string, string> = {};
  const errors: Record<string, string> = {};
  for (const field of inquiryForms[type].fields) {
    const error = validateField(field, data[field.name]);
    if (error) errors[field.name] = error;
    const v = data[field.name];
    values[field.name] = typeof v === "string" ? v.trim() : "";
  }
  return { values, errors };
}

export function isInquiryType(value: unknown): value is InquiryType {
  return value === "music-video" || value === "business";
}
