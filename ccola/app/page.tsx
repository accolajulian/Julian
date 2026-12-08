import { RedDot } from "@/components/RedDot";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { HoverVideo } from "@/components/HoverVideo";
import { INTRO_SCRIPT, IntroSplash } from "@/components/IntroSplash";
import { SocialIcons } from "@/components/SocialIcons";
import { siteConfig } from "@/site.config";

const SERVICES = [
  {
    num: "01",
    title: "Marketing & Advertising",
    desc: "Your business’s story, told in ads people actually watch.",
    href: "/marketing",
    media: "marketing",
    label: "Behind the scenes of a CCOLA shoot",
  },
  {
    num: "02",
    title: "Music Video Production",
    desc: "Your song’s story, told in pictures.",
    href: "/music-videos",
    media: "music-video",
    label: "Behind the scenes of a CCOLA music video",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <IntroSplash />
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <h1 className="visually-hidden">{siteConfig.name}</h1>

      <div className="container home-main">
        <div className="home-social reveal">
          <SocialIcons />
        </div>

        <div className="home-story reveal">
          <p className="home-story__title">
            <RedDot text="Every brand has a story." />{" "}
            <RedDot text="Every song has one too." />
          </p>
          <p className="home-story__lead">
            We find it, film it, and put it in front of the people who need to see it.
          </p>
        </div>

        <nav className="services-nav" aria-label="Services">
          <ul className="services-nav__list">
            {SERVICES.map((s, i) => (
              <li key={s.href} className={`reveal reveal--${i + 1}`}>
                <Link href={s.href} className="service-link" data-play-scope>
                  <span className="service-link__num">{s.num}</span>
                  <HoverVideo
                    src={`/media/${s.media}.mp4`}
                    poster={`/media/${s.media}.webp`}
                    label={s.label}
                    className="service-link__media fade-edges"
                    scope="parent"
                  />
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
        </nav>
      </div>

      <section className="home-about" aria-labelledby="about-heading">
        <div className="container home-about__grid">
          <h2 id="about-heading" className="section__label">
            About
          </h2>
          <div className="home-about__body">
            <p className="home-about__tagline"><RedDot text={siteConfig.tagline} /></p>
            <p>
              There’s something beautiful about making someone feel something without saying a
              word. A single frame, a piece of music, a moment that might otherwise go unnoticed.
            </p>
            <p>
              I’m Julian, the creative behind {siteConfig.name}. In a world where everything is
              fighting for our attention, I want to create something worth giving it to.
            </p>
            <p>
              Behind every artist, brand, and business is a story worth telling. My purpose is to
              bring yours to life through meaningful, personal, and impactful visuals. To create
              something that doesn’t just capture attention, but evokes emotion, builds connection,
              and leaves a lasting impression.
            </p>
            <p className="home-about__close">
              <RedDot text="Because great work isn’t just seen. It’s felt, and it’s remembered." />
            </p>
            <HoverVideo
              autoplay
              src="/media/eye.mp4"
              poster="/media/eye.webp"
              label="An eye opening, zooming into a red pupil"
              className="home-about__media fade-round"
            />
          </div>
        </div>
      </section>
    </>
  );
}
