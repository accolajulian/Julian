import type { Metadata } from "next";
import { InquiryPage } from "@/components/InquiryPage";
import { OfferPeek } from "@/components/OfferPeek";
import { MUSIC_VIDEO_BUNDLES, MUSIC_VIDEO_INTRO_NOTE, MUSIC_VIDEO_TERMS } from "@/lib/bundles";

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
      offer={
        <OfferPeek label="What’s included" price="$500 per video" bundles={MUSIC_VIDEO_BUNDLES} note={MUSIC_VIDEO_TERMS}>
          <p className="bundles__note">{MUSIC_VIDEO_INTRO_NOTE}</p>
        </OfferPeek>
      }
      successNote="We’ve received your project details. We’ll confirm your location, then email you a time to talk through your ideas."
    />
  );
}
