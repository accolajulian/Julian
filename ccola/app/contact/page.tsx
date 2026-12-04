import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with CCOLA Creative & Marketing about a music video or a marketing and advertising project.",
  alternates: { canonical: "/contact" },
};

const OPTIONS = [
  {
    num: "01",
    title: "Music video inquiry",
    text: "For artists, musicians and creative clients planning a music video.",
    href: "/music-videos/start",
    cta: "Start a Project",
  },
  {
    num: "02",
    title: "Business inquiry",
    text: "For businesses looking for video production and Facebook & Instagram advertising.",
    href: "/marketing/start",
    cta: "Grow Your Business",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Let’s make something."
        lead="Choose the inquiry that fits your project so we can ask the right questions from the start."
      />
      <section className="contact-options" aria-label="Inquiry types">
        <div className="container">
          <div className="contact-options__grid">
            {OPTIONS.map((o) => (
              <Link key={o.href} href={o.href} className="contact-card">
                <span className="contact-card__num">{o.num} —</span>
                <span className="contact-card__title">{o.title}</span>
                <span className="contact-card__text">{o.text}</span>
                <span className="contact-card__go">
                  {o.cta}
                  <ArrowIcon />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
