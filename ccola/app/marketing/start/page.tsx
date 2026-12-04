import type { Metadata } from "next";
import { InquiryPage } from "@/components/InquiryPage";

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
      successNote="We’ve received your inquiry and will follow up by email to discuss your goals."
    />
  );
}
