import type { Metadata } from "next";
import { InquiryPage } from "@/components/InquiryPage";

export const metadata: Metadata = {
  title: "Start a Music Video Project",
  description: "Tell CCOLA about your song and your vision. Start a music video project inquiry.",
  alternates: { canonical: "/music-videos/start" },
};

export default function MusicVideoInquiryPage() {
  return (
    <InquiryPage
      type="music-video"
      backHref="/music-videos"
      backLabel="Music Video Production"
      eyebrow="Music video inquiry"
      title="Start a project."
      lead="Share a few details about you and your song. The more you tell us about your vision, the better we can shape the concept."
      steps={[
        "Send us your inquiry.",
        "We review it and reach out to talk through ideas.",
        "We shape the concept and plan the shoot together.",
      ]}
      successNote="We’ve received your project details and will be in touch by email to talk through your ideas."
    />
  );
}
