import type { Metadata } from "next";
import { HoverVideo } from "@/components/HoverVideo";
import { ButtonLink } from "@/components/ButtonLink";
import { CallToAction } from "@/components/CallToAction";
import { PageIntro } from "@/components/PageIntro";
import { Section } from "@/components/Section";
import { HowWeWork } from "@/components/HowWeWork";
import { MUSIC_VIDEO_PROCESS } from "@/lib/bundles";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: "Music Video Production",
  description:
    "Music video production for recording artists and musicians: creative direction, cinematography, filming, editing and post-production by CCOLA.",
  alternates: { canonical: "/music-videos" },
};

const SERVICES = [
  {
    title: "Music video production",
    text: "Full production from pre-production planning through the shoot, built around your song and your budget.",
  },
  {
    title: "Cinematography & filming",
    text: "Considered camera work, lighting and composition that give your video a distinct look.",
  },
  {
    title: "Creative direction & concept",
    text: "Before anything is filmed, we develop the idea with you: story, mood, locations and visual references.",
  },
  {
    title: "Editing & post-production",
    text: "Cut to the music, with color grading and finishing so the final video is ready to release.",
  },
];

export default function MusicVideosPage() {
  const price = siteConfig.startingPrices.musicVideo;
  return (
    <>
      <PageIntro
        back={{ href: "/", label: "Home" }}
        media={<HoverVideo autoplay src="/media/storyboard.mp4" poster="/media/storyboard.webp" label="A CCOLA storyboard, shot by shot" className="fade-edges wide" />}
        note={price ? `Music videos typically start at ${price}, plus applicable sales tax. Every project is quoted to fit its scope.` : undefined}
        eyebrow="02 / Music Video Production"
        title="Every song has a story."
        lead="For recording artists and musicians. CCOLA finds the story in your song and tells it on screen, from the first idea to the final cut. Concept, filming and edit, all handled by one team."
      >
        <ButtonLink href="/music-videos/start" variant="red">Start a Project</ButtonLink>
      </PageIntro>

      <Section id="services" label="What we do" title="From concept to final cut.">
        <ul className="service-list">
          {SERVICES.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <HowWeWork
        title="From song to screen."
        lead="Five steps from our first call to your finished video."
        steps={MUSIC_VIDEO_PROCESS}
      />

      <CallToAction
        title="Have a song that needs a video?"
        text="Tell us about the track and what you have in mind. We’ll get back to you to talk through ideas and next steps."
        href="/music-videos/start"
        label="Start a Project"
        variant="red"
      />
    </>
  );
}
