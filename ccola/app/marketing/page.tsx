import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { CallToAction } from "@/components/CallToAction";
import { PageIntro } from "@/components/PageIntro";
import { Portfolio } from "@/components/Portfolio";
import { Section } from "@/components/Section";
import { marketingPortfolio } from "@/content/portfolio";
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
    title: "Creative built for the campaign",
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
  { title: "Discovery", text: "Understand the business, its customers, and goals." },
  { title: "Creative", text: "Develop advertising concepts and produce the content." },
  { title: "Launch", text: "Set up and launch the advertising campaign." },
  { title: "Optimize", text: "Monitor performance and improve campaigns over time." },
];

export default function MarketingPage() {
  const price = siteConfig.startingPrices.marketing;
  return (
    <>
      <PageIntro
        note={price ? `Marketing packages typically start at ${price}, plus your ad budget paid directly to Meta.` : undefined}
        eyebrow="01 / Marketing & Advertising"
        title="Advertising worth watching."
        lead="For business owners who want to improve their advertising and online presence. CCOLA produces your video content and runs your Facebook and Instagram campaigns, so the creative and the strategy work together."
      >
        <ButtonLink href="/marketing/start">Grow Your Business</ButtonLink>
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
        title="Great video and smart advertising belong together."
        intro={
          <p>
            Well-made video earns attention, but it needs the right audience to pay off. Strong targeting reaches the
            right people, but it can only perform as well as the creative in front of them. CCOLA handles both, so
            each one makes the other more effective.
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

      <Section id="work" label="Portfolio" title="Selected work.">
        <Portfolio items={marketingPortfolio} emptyText="Marketing case studies will be shared here soon." />
      </Section>

      <CallToAction
        title="Ready to grow your business?"
        text="Tell us about your business and what you want to achieve. We’ll follow up to discuss the right approach."
        href="/marketing/start"
        label="Grow Your Business"
      />
    </>
  );
}
