import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
export const Route = createFileRoute("/story")({ component: Story });
function Story() {
  return (
    <>
      <section className="page-hero story-page-hero">
        <p className="eyebrow">Our story</p>
        <h1>
          A place. Its people.
          <br />
          <em>Every cup.</em>
        </h1>
        <p>
          Discover the landscapes, coffee-growing communities and sourcing journey behind VANAM.
        </p>
      </section>
      <section className="story-editorial">
        <img
          src="/images/origin/araku-cherries.webp"
          alt="Representative photograph of unripe coffee cherries; not a supplier or farm photograph"
          loading="lazy"
          width={1400}
          height={1400}
        />
        <div>
          <p className="eyebrow">A little closer to where it begins</p>
          <h2>
            Where the hills
            <br />
            <em>hold the morning.</em>
          </h2>
          <p>
            In Andhra Pradesh's Eastern Ghats, Araku Valley is known for its highland landscapes
            and coffee culture. Discover the place, its traditions, and the ways people enjoy coffee.
          </p>
        </div>
      </section>
      <section className="values-section story-values">
        <div className="values-heading">
          <p className="eyebrow">The coffee journey</p>
          <h2>
            From branch
            <br />
            <em>to brew.</em>
          </h2>
          <p>A simple guide to exploring coffee and making a cup your own.</p>
        </div>
        <div className="journey-list">
          {[
            ["01", "Explore Araku Valley", "Discover the region's landscapes and coffee culture."],
            ["02", "Choose your coffee", "Browse whole beans, general-purpose ground coffee, or South Indian Filter Coffee."],
            ["03", "Find a brewing method", "Explore South Indian filter, French press, espresso, and pour-over."],
            ["04", "Make it your own", "Choose a coffee and a preparation method that suit your routine."],
          ].map(([n, t, d]) => (
            <article key={n}>
              <span>{n}</span>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="final-cta">
        <p className="eyebrow">A taste of the valley</p>
        <h2>
          Find your everyday
          <br />
          Araku coffee.
        </h2>
        <Link to="/shop" className="button button-light">
          Explore coffee <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}


