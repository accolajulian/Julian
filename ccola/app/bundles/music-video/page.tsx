import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { ProcessTimeline } from "@/components/ProcessTimeline";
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
    <section className="offer-process">
      <div className="container">
        <Link href="/bundles" className="back-link">
          <ArrowIcon />
          All bundles
        </Link>
        <header className="offer-process__head reveal">
          <p className="offer-process__eyebrow">
            {offer.name} · {offer.price}
          </p>
          <h1 className="offer-process__title">
            From song to screen<span className="offer-process__dot">.</span>
          </h1>
          <p className="offer-process__lead">Five steps from our first call to your finished video.</p>
        </header>
        <ProcessTimeline steps={MUSIC_VIDEO_PROCESS} />
      </div>
    </section>
  );
}
