/**
 * Inquiry form definitions — shared by the browser (instant validation)
 * and the server (/api/inquiry re-validates everything it receives).
 */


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
  /** Only shown (and only required) when another field has this value. */
  showIf?: { field: string; equals?: string; notIn?: readonly string[] };
  /** Choosing this value stops the inquiry, with this message instead of the send button. */
  stopIf?: { equals: string; message: string };
};

/** US states (and DC) for the State dropdown. */
export const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware",
  "District of Columbia", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas",
  "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York",
  "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island",
  "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington",
  "West Virginia", "Wisconsin", "Wyoming",
] as const;

/** CCOLA shoots in Wisconsin and the Chicago area (Illinois); anywhere else needs travel covered. */
export const HOME_STATES = ["Wisconsin", "Illinois"] as const;
export const TRAVEL_OPTIONS = ["Yes, I can cover travel", "No"] as const;

/**
 * Where the client is: city and state (a dropdown), and a travel question that only
 * appears when the state is outside Wisconsin and Illinois. Business inquiries also
 * get an optional street address.
 */
function locationFields({ street, cityPlaceholder }: { street?: boolean; cityPlaceholder: string }): FieldDef[] {
  return [
    ...(street
      ? [
          {
            name: "street",
            label: "Business address",
            kind: "text",
            required: false,
            autoComplete: "street-address",
            placeholder: "e.g. 123 Main St",
            maxLength: 200,
            wide: true,
          } satisfies FieldDef,
        ]
      : []),
    {
      name: "city",
      label: "City",
      kind: "text",
      required: true,
      autoComplete: "address-level2",
      placeholder: cityPlaceholder,
      maxLength: 120,
    },
    {
      name: "state",
      label: "State",
      kind: "select",
      required: true,
      options: US_STATES,
      hint: "We’re based in Wisconsin and the Chicago area.",
      maxLength: 40,
    },
    {
      name: "travel",
      label: "Would you cover travel for us to come to you?",
      kind: "select",
      required: true,
      options: TRAVEL_OPTIONS,
      hint: "Outside Wisconsin and Chicago, flights and lodging are added to the project cost.",
      maxLength: 40,
      wide: true,
      showIf: { field: "state", notIn: HOME_STATES },
      stopIf: {
        equals: "No",
        message:
          "Sorry, due to your location we’re not able to take on this project. If you’re ever in Wisconsin or Chicago, or able to cover travel, we’d love to hear from you.",
      },
    },
  ];
}

export const TIMELINE_OPTIONS = [
  "As soon as possible",
  "Within 1 month",
  "1-3 months",
  "3+ months",
  "Not sure yet",
] as const;

/** Optional: which marketing plan they're leaning toward. Settled on the call. */
export const PLAN_OPTIONS = ["Starter", "Growth", "Not sure yet"] as const;

/** Money Meta charges the client's own card for the ads to run. CCOLA never handles it. */
export const AD_SPEND_OPTIONS = [
  "Under $800 / month",
  "$800-$1,600 / month",
  "$1,600-$3,000 / month",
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
        name: "links",
        label: "Social media or music links",
        kind: "text",
        required: false,
        placeholder: "Instagram, Spotify, YouTube…",
        maxLength: 500,
      },
      ...locationFields({ cityPlaceholder: "e.g. Milwaukee" }),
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
      ...locationFields({ street: true, cityPlaceholder: "e.g. Madison" }),
      {
        name: "plan",
        label: "Which plan are you interested in?",
        kind: "select",
        required: false,
        options: PLAN_OPTIONS,
        hint: "Not sure is fine. We’ll go over both on the call.",
        maxLength: 40,
      },
      {
        name: "adSpend",
        label: "Monthly ad budget",
        kind: "select",
        required: true,
        options: AD_SPEND_OPTIONS,
        hint: "This never goes through us. Your card is connected to your Meta ads account and Meta charges it each month. We recommend $800 a month for Starter and $1,600 for Growth.",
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

/** Whether a field is shown, given the other answers. Hidden fields are skipped and left blank. */
export function isFieldShown(field: FieldDef, values: Record<string, unknown>): boolean {
  if (!field.showIf) return true;
  const raw = values[field.showIf.field];
  const v = typeof raw === "string" ? raw.trim() : "";
  if (field.showIf.notIn) return v !== "" && !field.showIf.notIn.includes(v);
  return v === field.showIf.equals;
}

/** The stop message, if an answer means the inquiry can't go ahead. */
export function stopMessage(type: InquiryType, values: Record<string, unknown>): string | null {
  for (const field of inquiryForms[type].fields) {
    if (!field.stopIf || !isFieldShown(field, values)) continue;
    const v = values[field.name];
    if (typeof v === "string" && v.trim() === field.stopIf.equals) return field.stopIf.message;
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
    if (!isFieldShown(field, data)) {
      values[field.name] = "";
      continue;
    }
    const error = validateField(field, data[field.name]);
    if (error) errors[field.name] = error;
    const v = data[field.name];
    values[field.name] = typeof v === "string" ? v.trim() : "";
  }
  const stop = stopMessage(type, data);
  if (stop) {
    const field = inquiryForms[type].fields.find((f) => f.stopIf && isFieldShown(f, data));
    if (field) errors[field.name] = stop;
  }
  return { values, errors };
}

export function isInquiryType(value: unknown): value is InquiryType {
  return value === "music-video" || value === "business";
}
