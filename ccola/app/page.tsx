import { RedDot } from "@/components/RedDot";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { SocialIcons } from "@/components/SocialIcons";
import { siteConfig } from "@/site.config";

const SERVICES = [
  {
    num: "01",
    title: "Marketing & Advertising",
    desc: "Video-led ads on Facebook and Instagram for businesses.",
    href: "/marketing",
  },
  {
    num: "02",
    title: "Music Video Production",
    desc: "Concept, filming and edit for artists and musicians.",
    href: "/music-videos",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <h1 className="visually-hidden">{siteConfig.name}</h1>

      <div className="container home-social reveal">
        <SocialIcons />
      </div>

      <nav className="services-nav" aria-label="Services">
        <div className="container">
          <ul className="services-nav__list">
            {SERVICES.map((s, i) => (
              <li key={s.href} className={`reveal reveal--${i + 1}`}>
                <Link href={s.href} className="service-link">
                  <span className="service-link__num">{s.num}</span>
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

      <section className="home-about" aria-labelledby="about-heading">
        <div className="container home-about__grid">
          <h2 id="about-heading" className="section__label">
            About
          </h2>
          <div className="home-about__body">
            <p className="home-about__tagline"><RedDot text={siteConfig.tagline} /></p>
            <p>
              {siteConfig.name} is a creative studio offering marketing and creative production services.
              We make video-led advertising for businesses and music videos for artists.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
