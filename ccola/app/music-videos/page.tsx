import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CallToAction } from "@/components/CallToAction";
import { PageIntro } from "@/components/PageIntro";
import { Portfolio } from "@/components/Portfolio";
import { Section } from "@/components/Section";
import { musicVideoPortfolio } from "@/content/portfolio";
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
    text: "Full production from pre-production planning through the shoot — built around your song and your budget.",
  },
  {
    title: "Cinematography & filming",
    text: "Considered camera work, lighting and composition that give your video a distinct look.",
  },
  {
    title: "Creative direction & concept",
    text: "We develop the idea with you — story, mood, locations and visual references — before anything is filmed.",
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
        note={price ? `Music videos typically start at ${price}. Every project is quoted to fit its scope.` : undefined}
        eyebrow="02 — Music Video Production"
        title="Music videos, made with intent."
        lead="For recording artists, musicians and creative clients. CCOLA takes your song from the first idea to the final cut — concept, filming, and edit, handled by one team."
      >
        <ButtonLink href="/music-videos/start">Start a Project</ButtonLink>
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

      <Section id="work" label="Portfolio" title="Selected work.">
        <Portfolio items={musicVideoPortfolio} emptyText="Our music video portfolio is being prepared and will be shared here soon." />
      </Section>

      <CallToAction
        title="Have a song that needs a video?"
        text="Tell us about the track and what you have in mind. We’ll get back to you to talk through ideas and next steps."
        href="/music-videos/start"
        label="Start a Project"
      />
    </>
  );
}
