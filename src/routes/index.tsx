import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowDown, Plus } from "lucide-react";
import { products, ProductCard } from "@/components/storefront";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VANAM COFFEE CO. | From Araku Hills, With Love" },
      {
        name: "description",
        content: "Premium Coffee from Araku Valley, Andhra Pradesh.",
      },
    ],
  }),
  component: Home,
});
function Home() {
  return (
    <>
      <section className="hero-section">
        <img
          className="hero-image"
          src="/images/hero/araku-valley-road.webp"
          alt="Misty green mountains around Araku Valley"
          fetchPriority="high"
          width={1792}
          height={1008}
        />
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">A coffee with a sense of place</p>
          <h1>
            From Araku Hills,
            <br />
            <em>With Love.</em>
          </h1>
          <p className="hero-description">Premium Coffee from Araku Valley, Andhra Pradesh.</p>
          <div className="hero-actions">
            <Link className="button button-light" to="/shop">
              Shop coffee <ArrowRight size={16} />
            </Link>
            <Link className="button button-outline" to="/story">
              Explore our story
            </Link>
          </div>
        </div>
        <a href="#origin" className="hero-scroll-cue">
          A place to begin <ArrowDown size={15} />
        </a>
      </section>
      <section className="intro-section" id="origin">
        <div className="intro-content">
          <div className="section-index">
            01 <span>·</span> A sense of place
          </div>
          <div className="intro-copy">
            <p className="eyebrow">The Araku coffee story</p>
            <h2>
              A little closer to
              <br />
              <em>where it begins.</em>
            </h2>
          </div>
          <div className="intro-aside">
            <p>
              In the Eastern Ghats, mornings arrive softly. Discover the landscapes, people and coffee
              traditions that make Araku Valley special.
            </p>
            <Link className="text-link" to="/story">
              Explore our story <ArrowRight size={15} />
            </Link>
          </div>
        </div>
        <div className="intro-image-wrap">
          <img
            className="origin-photo"
            src="/images/hero/araku-valley-range.webp"
            alt="Layered green mountain ridges"
            loading="lazy"
            width={1800}
            height={1200}
          />
          <div className="origin-location">
            <strong>Araku Valley</strong>
            <span>Andhra Pradesh, India</span>
          </div>
        </div>
      </section>      <section className="shop-section">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">From our hills to your home</p>
            <h2>
              A daily ritual,
              <br />
              <em>rooted in Araku.</em>
            </h2>
          </div>
          <Link to="/shop" className="text-link">
            Explore all coffee <ArrowRight size={15} />
          </Link>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <p className="sample-note">
          Sample prices shown for demonstration; update them when confirmed.
        </p>
      </section>
      <section className="values-section">
        <div className="values-heading">
          <p className="eyebrow">A little more behind every cup</p>
          <h2>
            Grounded in
            <br />
            <em>good things.</em>
          </h2>
          <p>
            Good coffee begins long before the kettle boils. It begins with place, care, and the
            small details that make a cup your own.
          </p>
        </div>
        <div className="value-grid">
          <article>
            <img
              src="/images/hero/araku-valley-range.webp"
              alt="Araku Valley mountain landscape"
              loading="lazy"
              width={1800}
              height={1200}
            />
            <span>01 / PLACE</span>
            <h3>Araku Valley</h3>
            <p>A landscape with a distinctive coffee culture and traditions.</p>
          </article>
          <article>
            <img
              src="/images/why/grinding-beans.webp"
              alt="Whole beans loaded into a hand coffee grinder"
              loading="lazy"
              width={1200}
              height={800}
            />
            <span>02 / CHARACTER</span>
            <h3>Distinctive by nature</h3>
            <p>Each cup carries the warmth and character of its place of origin.</p>
          </article>
          <article>
            <img
              src="/images/products/ground-coffee-bowl.webp"
              alt="Freshly ground coffee in a bowl"
              loading="lazy"
              width={1200}
              height={1600}
            />
            <span>03 / YOUR RITUAL</span>
            <h3>Beans or ground</h3>
            <p>Choose a format that fits the way you like to make coffee.</p>
          </article>
          <article>
            <img
              src="/images/brewing/pour-over.webp"
              alt="Coffee slowly brewed by pour-over"
              loading="lazy"
              width={1200}
              height={1600}
            />
            <span>04 / SLOW MOMENTS</span>
            <h3>Made for the everyday</h3>
            <p>A thoughtful cup for the first light or a late afternoon pause.</p>
          </article>
        </div>
      </section>
      <section className="story-section">
        <div className="story-photo">
          <img
            src="/images/origin/araku-cherries.webp"
            alt="Unripe coffee cherries growing in Araku Valley"
            loading="lazy"
            width={1200}
            height={1800}
          />
        </div>
        <div className="story-copy">
          <p className="eyebrow">Our story begins in Araku</p>
          <h2>
            A valley.
            <br />
            <em>A cup. A connection.</em>
          </h2>
          <p className="story-description">
            A place can change the way coffee tastes. Come a little closer to the valley, its
            landscape, and the story behind the cup.
          </p>
          <Link className="button button-light" to="/story">
            Meet Araku <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="guide-section">
        <div className="guide-heading">
          <p className="eyebrow">The way you brew</p>
          <h2>
            Make room for
            <br />
            <em>your kind of coffee.</em>
          </h2>
          <p className="guide-description">
            A small guide to four familiar brewing rituals. Find the one that feels like you.
          </p>
          <Link to="/guide" className="text-link">
            Explore the brew guide <ArrowRight size={15} />
          </Link>
        </div>
        <div className="brew-list">
          {[
            ["01", "South Indian filter", "Rich, slow and deeply comforting"],
            ["02", "French press", "Full-bodied with a little texture"],
            ["03", "Espresso", "A concentrated, lively little cup"],
            ["04", "Pour-over", "Clean, bright and unhurried"],
          ].map(([n, title, desc]) => (
            <Link to="/guide" key={n} className="brew-item">
              <span>{n}</span>
              <div>
                <strong>{title}</strong>
                <small>{desc}</small>
              </div>
              <ArrowRight size={16} />
            </Link>
          ))}
        </div>
      </section>
      <section className="faq-section">
        <div>
          <p className="eyebrow">A few things you might wonder</p>
          <h2>
            Good to
            <br />
            <em>know.</em>
          </h2>
          <Link className="text-link" to="/contact">
            Still curious? Get in touch <ArrowRight size={15} />
          </Link>
        </div>
        <div className="faq-list">
          {[
            [
              "What is the difference between coffee beans and ground coffee?",
              "Whole beans can be ground to suit a chosen brewing method. Ground coffee is already ground; its grind size and suitability for particular methods are to be confirmed.",
            ],
            [
              "What is the difference between ground coffee and South Indian filter coffee?",
              "Ground coffee is a general-purpose ground coffee. South Indian Filter Coffee is intended for traditional South Indian filter preparation.",
            ],
            [
              "Which coffee should I choose?",
              "Choose whole beans if you want to grind for your method, general-purpose ground coffee for a ready-ground option, or South Indian Filter Coffee for traditional filter preparation.",
            ],
            [
              "What pack sizes are available?",
              "All three products are shown in 250g, 500g, and 1kg options. Prices are editable placeholders pending confirmation.",
            ],
            [
              "How should I store coffee?",
              "Keep coffee in an airtight container in a cool, dry place, away from sunlight and strong aromas.",
            ],
            [
              "How can I contact you?",
              "Use the contact page to leave a sample message. Business contact details will be added once confirmed.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span>+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="final-cta">
        <p className="eyebrow">Your next cup is waiting</p>
        <h2>
          Bring the taste
          <br />
          of the hills home.
        </h2>
        <Link className="button button-light" to="/shop">
          Shop coffee <ArrowRight size={16} />
        </Link>
        <Plus className="cta-mark" />
      </section>
    </>
  );
}

