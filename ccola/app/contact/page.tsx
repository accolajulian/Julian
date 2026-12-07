import type { Metadata } from "next";
import { ContactCard } from "@/components/ContactCard";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with CCOLA Studio about a marketing and advertising project or a music video.",
  alternates: { canonical: "/contact" },
};

const OPTIONS = [
  {
    num: "01",
    title: "Business inquiry",
    text: "For businesses looking for video production and Facebook & Instagram advertising.",
    href: "/marketing/start",
    cta: "Grow Your Business",
  },
  {
    num: "02",
    title: "Music video inquiry",
    text: "For artists, musicians and creative clients planning a music video.",
    href: "/music-videos/start",
    cta: "Start a Project",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageIntro
        back={{ href: "/", label: "Home" }}
        eyebrow="Contact"
        title="Let’s make something."
        lead="Choose the inquiry that fits your project so we can ask the right questions from the start."
      />
      <section className="contact-options" aria-label="Inquiry types">
        <div className="container">
          <div className="contact-options__grid">
            {OPTIONS.map((o) => (
              <ContactCard key={o.href} {...o} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
