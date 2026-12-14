import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDownRight, ArrowRight, Coffee, Menu, X } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Araku Coffee | From Araku Hills, With Love" },
      {
        name: "description",
        content:
          "Discover the distinctive taste of coffee from the beautiful hills of Araku Valley.",
      },
      { property: "og:title", content: "Araku Coffee | From Araku Hills, With Love" },
      {
        property: "og:description",
        content:
          "Discover the distinctive taste of coffee from the beautiful hills of Araku Valley.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" id="top">
      <div className="announcement-bar">
        <span>From the hills of Araku Valley, Andhra Pradesh</span>
        <ArrowDownRight aria-hidden="true" size={14} strokeWidth={1.6} />
      </div>

      <header className="site-header">
        <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Araku Coffee home">
          <span className="wordmark-name">ARAKU</span>
          <span className="wordmark-caption">COFFEE · ANDHRA PRADESH</span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <a href="#top" onClick={closeMenu}>Home</a>
          <a href="#shop" onClick={closeMenu}>Shop</a>
          <a href="#our-story" onClick={closeMenu}>Our story</a>
          <a href="#coffee-guide" onClick={closeMenu}>Coffee guide</a>
          <a className="nav-shop-link" href="#shop" onClick={closeMenu}>
            Explore coffee <ArrowRight aria-hidden="true" size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src="/images/araku-hills-editorial.webp"
            alt=""
            fetchPriority="high"
            width={1792}
            height={1008}
          />
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">A coffee with a sense of place</p>
            <h1 id="hero-title">From Araku Hills,<br />With Love.</h1>
            <p className="hero-description">
              Discover the distinctive taste of coffee from the beautiful hills of Araku Valley.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#shop">
                Shop coffee <ArrowRight aria-hidden="true" size={16} />
              </a>
              <a className="button button-outline" href="#our-story">
                Explore our story
              </a>
            </div>
          </div>
          <div className="hero-footnote">
            <span>17° north · Araku Valley</span>
            <span className="hero-footnote-rule" />
            <span>Andhra Pradesh, India</span>
          </div>
          <div className="hero-scroll-cue" aria-hidden="true">
            <span>Scroll to discover</span>
            <ArrowDownRight size={15} />
          </div>
        </section>

        <section className="intro-section" aria-labelledby="intro-title">
          <div className="section-index">01 <span>·</span> A sense of place</div>
          <div className="intro-copy">
            <p className="eyebrow">The Araku coffee story</p>
            <h2 id="intro-title">A little closer to<br /><em>where it begins.</em></h2>
          </div>
          <div className="intro-aside">
            <p>
              Our coffee is sourced from Araku Valley, Andhra Pradesh. We’re building a thoughtful
              place to discover its story, explore each coffee, and find your own way to brew.
            </p>
            <a className="text-link" href="#our-story">
              Get to know Araku <ArrowRight aria-hidden="true" size={15} />
            </a>
          </div>
        </section>

        <section className="shop-section" id="shop" aria-labelledby="shop-title">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow">Find your format</p>
              <h2 id="shop-title">Coffee for your<br /><em>everyday ritual.</em></h2>
            </div>
            <p className="section-note">
              Choose the format you love. Product details and pack sizes will follow once confirmed.
            </p>
          </div>

          <div className="category-grid">
            <article className="category-card category-card-beans">
              <div className="category-card-topline">
                <span>01 / THE FORMAT</span>
                <Coffee aria-hidden="true" size={20} strokeWidth={1.3} />
              </div>
              <div className="category-card-copy">
                <p className="eyebrow">For the curious cup</p>
                <h3>Coffee beans</h3>
                <p>Whole coffee, ready for the way you like to brew.</p>
              </div>
              <span className="category-card-index">01</span>
            </article>

            <article className="category-card category-card-powder">
              <div className="category-card-topline">
                <span>02 / THE FORMAT</span>
                <Coffee aria-hidden="true" size={20} strokeWidth={1.3} />
              </div>
              <div className="category-card-copy">
                <p className="eyebrow">For the familiar ritual</p>
                <h3>Coffee powder</h3>
                <p>A considered everyday choice for your coffee moment.</p>
              </div>
              <span className="category-card-index">02</span>
            </article>
          </div>
        </section>

        <section className="story-section" id="our-story" aria-labelledby="story-title">
          <div className="story-mark" aria-hidden="true">A.</div>
          <div className="story-copy">
            <p className="eyebrow">Our story begins in Araku</p>
            <h2 id="story-title">A valley.<br /><em>A cup. A connection.</em></h2>
            <p className="story-description">
              Araku Valley, in Andhra Pradesh, is where this coffee story begins. More about the
              people, sourcing, and journey will be shared as the details are confirmed.
            </p>
            <a className="button button-light" href="#coffee-guide">
              Discover the coffee guide <ArrowRight aria-hidden="true" size={16} />
            </a>
          </div>
          <div className="story-coordinate" aria-hidden="true">ARAKU VALLEY<br />ANDHRA PRADESH</div>
        </section>

        <section className="guide-section" id="coffee-guide" aria-labelledby="guide-title">
          <div className="guide-heading">
            <p className="eyebrow">The way you brew</p>
            <h2 id="guide-title">Make room for<br /><em>your kind of coffee.</em></h2>
            <p className="guide-description">
              A guide to the brewing rituals our coffee can be part of. Specific recommendations
              will be added alongside the confirmed product details.
            </p>
          </div>
          <div className="brew-list" aria-label="Brewing methods">
            <div className="brew-item"><span>01</span><strong>South Indian filter</strong><ArrowRight aria-hidden="true" size={16} /></div>
            <div className="brew-item"><span>02</span><strong>French press</strong><ArrowRight aria-hidden="true" size={16} /></div>
            <div className="brew-item"><span>03</span><strong>Espresso</strong><ArrowRight aria-hidden="true" size={16} /></div>
            <div className="brew-item"><span>04</span><strong>Pour-over</strong><ArrowRight aria-hidden="true" size={16} /></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-wordmark" href="#top">
          <span className="wordmark-name">ARAKU</span>
          <span className="wordmark-caption">COFFEE · ANDHRA PRADESH</span>
        </a>
        <p>From Araku Hills, With Love.</p>
        <a className="footer-top-link" href="#top">Back to top <ArrowRight aria-hidden="true" size={15} /></a>
        <div className="footer-bottom">
          <span>Araku Coffee</span>
          <span>Araku Valley · Andhra Pradesh, India</span>
        </div>
      </footer>
    </div>
  );
}
