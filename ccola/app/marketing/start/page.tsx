import type { Metadata } from "next";
import { InquiryPage } from "@/components/InquiryPage";

export const metadata: Metadata = {
  title: "Grow Your Business — Inquiry",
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
      eyebrow="Business inquiry"
      title="Grow your business."
      lead="Tell us about your business and what you want to achieve. We’ll use this to prepare for our first conversation."
      steps={[
        "Send us your inquiry.",
        "We review your business and goals.",
        "We follow up to discuss the right approach.",
      ]}
      successNote="We’ve received your inquiry and will follow up by email to discuss your goals."
    />
  );
}
