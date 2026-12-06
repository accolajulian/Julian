import type { Metadata } from "next";
import { HoverVideo } from "@/components/HoverVideo";
import { BundleCards } from "@/components/BundleCards";
import { ButtonLink } from "@/components/ButtonLink";
import { CallToAction } from "@/components/CallToAction";
import { PageIntro } from "@/components/PageIntro";
import { Section } from "@/components/Section";
import { AD_SPEND_NOTE, MARKETING_BUNDLES } from "@/lib/bundles";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: "Marketing & Advertising",
  description:
    "Commercial video production and Facebook & Instagram advertising for businesses: ad creative, campaign setup, management, optimization and reporting by CCOLA.",
  alternates: { canonical: "/marketing" },
};

const SERVICES = [
  {
    title: "Commercial video production",
    text: "Short-form and long-form video for your brand, products and services, shot for the platforms where your customers are.",
  },
  {
    title: "Facebook & Instagram advertising",
    text: "Paid campaigns through Meta, aimed at the people most likely to become your customers.",
  },
  {
    title: "Ad creative development",
    text: "Hooks, scripts, edits and formats designed to stop the scroll and communicate clearly.",
  },
  {
    title: "Campaign setup",
    text: "Audiences, placements, budgets and tracking set up properly from the start.",
  },
  {
    title: "Ad management & optimization",
    text: "Ongoing adjustments to creative, targeting and spend based on what’s actually working.",
  },
  {
    title: "Performance tracking & reporting",
    text: "Clear, regular reporting so you always know what your advertising is doing for your business.",
  },
];

const VALUE = [
  {
    title: "Stories made for the feed",
    text: "Because we plan the ads and shoot the video, the content is made for how it will run, with the right length, format and message.",
  },
  {
    title: "One team, one direction",
    text: "No hand-offs between a production company and a separate ad agency. Strategy and creative stay aligned.",
  },
  {
    title: "Easier to improve",
    text: "When results come in, we can refine both the targeting and the creative itself, not just one or the other.",
  },
];

const PROCESS = [
  { title: "Find the story", text: "Learn your business, your customers and what makes you different." },
  { title: "Shape it", text: "Turn that into ad concepts: the hook, the script and the look." },
  { title: "Tell it", text: "Film and edit the content, made for how it will run." },
  { title: "Share it", text: "Launch the campaign, see what lands, and keep improving it." },
];

export default function MarketingPage() {
  const price = siteConfig.startingPrices.marketing;
  return (
    <>
      <PageIntro
        media={<HoverVideo autoplay src="/media/meta.mp4" poster="/media/meta.webp" label="Facebook and its apps turning into the Meta logo" className="fade-edges" />}
        note={price ? `Marketing packages typically start at ${price}, plus your ad budget paid directly to Meta.` : undefined}
        eyebrow="01 / Marketing & Advertising"
        title="Your story, in ads people watch."
        lead="People scroll past sales pitches. They stop for stories. CCOLA finds the story behind your business, films it, and runs it as Facebook and Instagram ads, so the story reaches the people most likely to become your customers."
      >
        <ButtonLink href="/marketing/start" variant="red">Grow Your Business</ButtonLink>
      </PageIntro>

      <Section id="services" label="Services" title="Everything your advertising needs, in one place.">
        <ul className="service-list">
          {SERVICES.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="approach"
        label="Why it works"
        title="A good story needs an audience."
        intro={
          <p>
            A story earns attention, but it only pays off when the right people see it. Strong targeting reaches
            those people, but it can only work as well as the story in front of them. CCOLA handles both, so each
            one makes the other more effective.
          </p>
        }
      >
        <ul className="value-points">
          {VALUE.map((v) => (
            <li key={v.title}>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="process" label="Process" title="How we work.">
        <ol className="process">
          {PROCESS.map((p, i) => (
            <li key={p.title}>
              <span className="process__num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </Section>


      <Section id="bundles" label="Bundles" title="Pick your bundle." intro={<p>Every ad pairs a short intro (the hook) with a main video, so we can test which hook brings in the most customers. Pick a starting point, or tell us about your business and we’ll help you choose.</p>}>
        <BundleCards bundles={MARKETING_BUNDLES} startHref="/marketing/start" note={AD_SPEND_NOTE} />
      </Section>

      <CallToAction
        title="Ready to grow your business?"
        text="Tell us about your business and what you want to achieve. We’ll follow up to discuss the right approach."
        href="/marketing/start"
        label="Grow Your Business"
        variant="red"
      />
    </>
  );
}
