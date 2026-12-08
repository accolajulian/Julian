import type { Metadata } from "next";
import { InquiryPage } from "@/components/InquiryPage";
import { OfferPeek } from "@/components/OfferPeek";
import { MUSIC_VIDEO_BUNDLES, MUSIC_VIDEO_PROCESS, MUSIC_VIDEO_INTRO_NOTE, MUSIC_VIDEO_TERMS } from "@/lib/bundles";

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
      process={{
        eyebrow: "Music Video · How we work",
        title: "From song to screen.",
        lead: "Here’s what happens from the moment you reach out to your finished video.",
        steps: MUSIC_VIDEO_PROCESS,
        cue: "Ready? Tell us about your song",
      }}
      offer={
        <OfferPeek label="What’s included" price="$500 per video" bundles={MUSIC_VIDEO_BUNDLES} note={MUSIC_VIDEO_TERMS}>
          <p className="bundles__note">{MUSIC_VIDEO_INTRO_NOTE}</p>
        </OfferPeek>
      }
      successNote="We’ve received your project details. Pick a time below for a quick call to talk through your song and your ideas."
    />
  );
}
