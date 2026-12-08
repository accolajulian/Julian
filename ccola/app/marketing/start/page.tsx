import type { Metadata } from "next";
import { InquiryPage } from "@/components/InquiryPage";
import { BundleCards } from "@/components/BundleCards";
import { PlanMonths } from "@/components/PlanMonths";
import { MARKETING_BUNDLES, MARKETING_PROCESS, RETAINER_TERMS } from "@/lib/bundles";

export const metadata: Metadata = {
  title: "Grow Your Business",
  description:
    "Tell CCOLA about your business and goals. Start a marketing and advertising inquiry for video production and Meta ads.",
  alternates: { canonical: "/marketing/start" },
};

export default function BusinessInquiryPage() {
  return (
    <InquiryPage
      type="business"
      backHref="/marketing"
      backLabel="Marketing & Advertising"
      title="Business inquiry"
      lead="Tell us a little about your business. We’ll get back to you by email."
      process={{
        eyebrow: "Marketing · How we work",
        title: "From camera to customers.",
        lead: "Here’s what happens from the moment you reach out to your ads bringing people in.",
        steps: MARKETING_PROCESS,
        cue: "See the plans",
      }}
      services={{
        eyebrow: "Marketing · Plans",
        title: "Pick your plan.",
        lead: "Two monthly plans. Not sure which fits? Pick “Not sure yet” in the form and we’ll figure it out on the call.",
        content: <BundleCards hideProcess between={<PlanMonths />} bundles={MARKETING_BUNDLES} note={RETAINER_TERMS} />,
        cue: "Ready? Tell us about your business",
      }}
      successNote="We’ve received your inquiry. Pick a time below for a quick call to talk through your business and your goals."
    />
  );
}
