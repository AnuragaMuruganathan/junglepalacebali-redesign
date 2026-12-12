import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import { Img } from "@/components/Img";
import { Brush } from "@/components/Brush";
import { LazyVideo } from "@/components/LazyVideo";
import { DriftWall } from "@/components/DriftWall";
import { InquiryForm } from "@/components/InquiryForm";
import { Motion } from "@/components/Motion";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrubText } from "@/components/ScrubText";
import { Marquee } from "@/components/Marquee";
import { SpacesSwitcher } from "@/components/SpacesSwitcher";

const STEPS = [
  { title: "Get in Touch", text: "Share your vision and preferred dates through the form." },
  { title: "Co-Create With Us", text: "We connect personally to make sure it's the right fit and answer every question." },
  { title: "Host Your Vision", text: "Secure your booking and host an unforgettable experience in a space that supports your work." },
];

const FACILITIES = ["Music Studio", "Dojo", "Sauna", "Ice Bath", "Fire Pit", "Water Features", "Designed Jungle", "12 Bedrooms"];
const MAPS = "https://www.google.com/maps/search/?api=1&query=Tampaksiring%2C%20Gianyar%2C%20Bali";

export default function Home() {
  return (
    <>
      <a href="#vision" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />

        {/* Vision: one statement that lights up as you read, prints drifting at different depths */}
        <section id="vision" className="frame vision tone-kraft">
          <div className="vision__float vf--a" data-parallax="14" data-polaroids>
            <figure className="polaroid">
              <Img name="pool-woman" alt="Guest in the infinity pool looking over the palms" sizes="(max-width: 1024px) 40vw, 22vw" />
            </figure>
          </div>
          <div className="vision__float vf--b" data-parallax="26" data-polaroids>
            <figure className="polaroid">
              <Img name="palace-drone" alt="Jungle Palace terraces among the coconut palms" sizes="(max-width: 1024px) 40vw, 24vw" />
            </figure>
          </div>
          <div className="vision__float vf--c" data-parallax="8" data-polaroids>
            <figure className="polaroid">
              <Img name="rice-field" alt="Guest in flowing white robes above the rice fields" sizes="(max-width: 1024px) 40vw, 22vw" />
            </figure>
          </div>
          <div className="vision__float vf--d" data-parallax="20" data-polaroids>
            <figure className="polaroid">
              <Img name="smile" alt="A guest laughing in the palace garden" sizes="(max-width: 1024px) 40vw, 22vw" />
            </figure>
          </div>
          <div className="vision__copy">
            <ScrubText
              as="h2"
              className="statement"
              text="Your Vision deserves more than another sterile venue. You need a sacred container with the energetic integrity to match your work."
            />
            <div data-reveal>
              <a href="#inquire" className="btn btn--cream">
                Inquire for bookings
              </a>
            </div>
          </div>
          <Brush edge="bottom" color="var(--cream)" />
        </section>

        {/* Venue: headline set with inline photo pills, facilities band */}
        <section id="venue" className="frame venue tone-cream">
          <div className="venue__main">
            <h2 className="pillhead" data-pills>
              Welcome to{" "}
              <span className="pill" aria-hidden="true">
                <Img name="pool-woman" alt="" sizes="20vw" />
              </span>{" "}
              Jungle Palace, a Living Temple{" "}
              <span className="pill" aria-hidden="true">
                <Img name="gazebo-guitar" alt="" sizes="20vw" />
              </span>{" "}
              for Creation and <span className="pill pill--text">Connection</span>{" "}
              <span className="pill" aria-hidden="true">
                <Img name="canopy" alt="" sizes="20vw" />
              </span>
            </h2>
            <div className="venue__row" data-reveal="stagger">
              <p>Not just a venue: an intentionally designed sanctuary for high-calibre creation. We hold the container, so you can focus on your genius.</p>
              <a href="#inquire" className="btn btn--olive">
                Inquire for bookings
              </a>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/palace-illustration.webp" alt="" width={512} height={512} className="venue__art" loading="lazy" />
            </div>
          </div>
          <Marquee items={FACILITIES} tone="kraft" />
        </section>

        {/* Film: grows from a rounded card to full bleed */}
        <section id="film" className="frame film tone-night" aria-label="Film of Jungle Palace">
          <div className="film__card" data-film>
            <LazyVideo src="/media/film.mp4" poster="/media/film-poster.webp" />
          </div>
        </section>

        {/* Spaces: service-list tabs swap a large image stage */}
        <section id="spaces" className="frame spaces tone-cream">
          <h2 className="h2 spaces__title">
            What You{" "}
            <span className="scribble">
              Get
              <span aria-hidden="true" className="scribble__line scribble__line--olive" />
            </span>
          </h2>
          <SpacesSwitcher />
        </section>

        {/* Story: words light up, two photos at different depths */}
        <section id="story" className="frame story tone-kraft">
          <Brush edge="top" color="var(--cream)" />
          <div className="story__copy">
            <h2 className="h2" data-reveal>
              We Built What We Couldn&rsquo;t Find.
            </h2>
            <ScrubText
              className="story__scrub"
              text="As creators and leaders ourselves, we were tired of choosing between sacred natural spaces and the high-spec facilities world-class events need. We're your high-integrity partner in Bali, so the container is as powerful as the content you deliver."
            />
          </div>
          <div className="story__media">
            <figure className="rcard story__img story__img--a" data-parallax="3">
              <Img name="pool-people" alt="Guests around the palace pool terrace" sizes="(max-width: 1024px) 160vw, 64vw" />
            </figure>
            <figure className="rcard story__img story__img--b" data-parallax="18">
              <Img name="garden-talk" alt="A talk in the temple garden" sizes="(max-width: 1024px) 80vw, 40vw" />
            </figure>
          </div>
          <Brush edge="bottom" color="var(--night)" />
        </section>

        {/* Gallery: two drifting rows */}
        <section id="gallery" className="frame gallery tone-night">
          <div className="gallery__head" data-reveal="stagger">
            <h2 className="h2">Life at the Palace</h2>
            <p>Select any photo to see it full size.</p>
          </div>
          <DriftWall />
        </section>

        {/* Steps: portrait + drawn path */}
        <section id="steps" className="frame steps tone-cream">
          <div className="steps__photo rcard">
            <Img name="community" alt="A retreat group gathered together in the palace jungle" sizes="(max-width: 1024px) 150vw, 92vw" />
          </div>
          <div className="steps__body">
            <h2 className="h2" data-reveal>
              Three Simple Steps
            </h2>
            <div className="path">
              <ol className="path__list">
                {STEPS.map((s, i) => (
                  <li key={s.title} className="path__step" data-step>
                    {/* connector from this dot to the next one; none after the last step */}
                    {i < STEPS.length - 1 ? (
                      <span className="path__line" aria-hidden="true">
                        <span className="path__fill" data-path />
                      </span>
                    ) : null}
                    <span className="path__dot" aria-hidden="true" />
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <a href="#inquire" className="btn btn--olive">
              Inquire for bookings
            </a>
          </div>
          <div className="steps__side" data-polaroids>
            <figure className="polaroid polaroid--f">
              <Img name="gazebo-guitar" alt="Guests with a guitar in a jungle daybed" sizes="(max-width: 1024px) 60vw, 36vw" />
            </figure>
            <figure className="polaroid polaroid--g">
              <Img name="nest" alt="Woven bamboo nest hanging in the garden" sizes="(max-width: 1024px) 50vw, 26vw" />
            </figure>
          </div>
        </section>

        {/* Inquire: photo with the invitation + form */}
        <section id="inquire" className="frame inquire tone-night">
          <Brush edge="top" color="var(--cream)" />
          <div className="inquire__canvas">
            <div className="inquire__zoom" data-zoom>
              <Img name="palace-top" alt="The palace roofs and pool from above, wrapped in jungle" sizes="(max-width: 1024px) 160vw, 125vw" />
            </div>
            <div className="inquire__canvas-copy" data-reveal="stagger">
              <h2 className="h2">Let&rsquo;s Talk</h2>
              <p>Share your vision and preferred dates. We reply personally to every inquiry.</p>
            </div>
          </div>
          <div className="inquire__form">
            <InquiryForm />
          </div>
        </section>

        {/* Visit: last section, fits on one screen with the footer */}
        <section id="visit" className="frame frame--last visit tone-cream">
          <Brush edge="top" color="var(--night)" />
          <div className="visit__main">
            <div className="visit__copy" data-reveal="stagger">
              <h2 className="h2">The Canvas Awaits Your Vision.</h2>
              <p>Renovations are nearing completion. We&rsquo;re now accepting pre-booking inquiries from aligned leaders and creators.</p>
              <div>
                <a href="#inquire" className="btn btn--olive">
                  Inquire for bookings
                </a>
              </div>
            </div>
            <figure className="visit__map">
              <div className="visit__frame rcard">
                <iframe
                  title="Map showing Jungle Palace in Tampaksiring, Bali"
                  src="https://maps.google.com/maps?q=Tampaksiring%2C%20Gianyar%2C%20Bali&z=11&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <figcaption className="visit__where">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                <span>Tampaksiring, Bali. 25 minutes north of Ubud.</span>
                <a href={MAPS} className="btn btn--line btn--sm" target="_blank" rel="noopener noreferrer">
                  Get directions
                </a>
              </figcaption>
            </figure>
          </div>
        </section>
      </main>
      <Footer />
      <Motion />
      <SmoothScroll />
    </>
  );
}
