import type { Metadata } from "next";
import { OfferProcess } from "@/components/OfferProcess";
import { MUSIC_VIDEO_BUNDLES, MUSIC_VIDEO_PROCESS } from "@/lib/bundles";

/** Unlisted, like /bundles: shown on the call. */
export const metadata: Metadata = {
  title: "Music Video: From Song to Screen",
  robots: { index: false, follow: false },
  alternates: { canonical: "/bundles/music-video" },
};

export default function MusicVideoProcessPage() {
  const offer = MUSIC_VIDEO_BUNDLES[0];
  return (
    <OfferProcess
      eyebrow={`${offer.name} · ${offer.price}`}
      title="From song to screen"
      lead="Five steps from our first call to your finished video."
      steps={MUSIC_VIDEO_PROCESS}
    />
  );
}
