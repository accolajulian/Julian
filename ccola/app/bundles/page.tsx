import type { Metadata } from "next";
import { BundleCards } from "@/components/BundleCards";
import { Section } from "@/components/Section";
import {
  AD_SPEND_NOTE,
  MARKETING_BUNDLES,
  MUSIC_VIDEO_BUNDLES,
  MUSIC_VIDEO_INTRO_NOTE,
  MUSIC_VIDEO_TERMS,
} from "@/lib/bundles";

/**
 * Unlisted: not in the menu or the sitemap, and hidden from search engines.
 * Shared on the call, once we know what the client needs.
 */
export const metadata: Metadata = {
  title: "Bundles",
  robots: { index: false, follow: false },
  alternates: { canonical: "/bundles" },
};

export default function BundlesPage() {
  return (
    <>
      <Section
        id="music-video-bundles"
        label="Music videos"
        title="Music videos."
        intro={<p>Every video is built around your song.</p>}
      >
        <BundleCards bundles={MUSIC_VIDEO_BUNDLES} note={MUSIC_VIDEO_TERMS} />
        <p className="bundles__note">{MUSIC_VIDEO_INTRO_NOTE}</p>
      </Section>
      <Section
        id="marketing-bundles"
        label="Marketing & Advertising"
        title="Marketing bundles."
        intro={<p>Video ads made for your business and run for you on Facebook and Instagram.</p>}
      >
        <BundleCards bundles={MARKETING_BUNDLES} note={AD_SPEND_NOTE} />
      </Section>
    </>
  );
}
