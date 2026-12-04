import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { siteConfig } from "@/site.config";

const SERVICES = [
  {
    num: "01",
    title: "Music Video Production",
    desc: "For artists and musicians — concept, filming and edit.",
    href: "/music-videos",
  },
  {
    num: "02",
    title: "Marketing & Advertising",
    desc: "For businesses — video-led ads on Facebook and Instagram.",
    href: "/marketing",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="home-title">
        <div className="container">
          <p className="eyebrow reveal">{siteConfig.name}</p>
          <h1 id="home-title" className="home-hero__title reveal reveal--1">
            Creative that makes an impression<span className="dot">.</span>
          </h1>
          <p className="home-hero__lead reveal reveal--2">
            CCOLA is a creative studio offering creative production and marketing services — music videos for artists,
            and video-led advertising for businesses.
          </p>
        </div>
      </section>

      <nav className="services-nav" aria-label="Services">
        <div className="container">
          <ul className="services-nav__list reveal reveal--3">
            {SERVICES.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="service-link">
                  <span className="service-link__num">{s.num} —</span>
                  <span className="service-link__text">
                    <span className="service-link__title">{s.title}</span>
                    <span className="service-link__desc">{s.desc}</span>
                  </span>
                  <span className="service-link__arrow" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
