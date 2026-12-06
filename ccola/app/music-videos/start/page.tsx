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
      title="Music video inquiry"
      lead="Tell us a little about you and your song. We’ll get back to you by email."
      successNote="We’ve received your project details. We’ll confirm your location, then email you a time to talk through your ideas."
    />
  );
}
