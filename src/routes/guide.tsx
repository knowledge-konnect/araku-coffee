import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
const methods: [string, string, string, string][] = [
  [
    "South Indian Filter",
    "Place coffee in the upper chamber and add hot water. The brewed decoction slowly collects in the lower chamber.",
    "/images/brewing/south-indian-filter-setup.jpg",
    "Traditional South Indian brass coffee filter beside a davara tumbler.",
  ],
  [
    "French Press",
    "Steep ground coffee in hot water, then press the plunger down slowly to separate the grounds from the brew.",
    "/images/brewing/french-press-brew.jpg",
    "Glass French press filled with freshly brewed coffee.",
  ],
  [
    "Espresso",
    "An espresso machine forces hot water under pressure through finely ground coffee to extract a concentrated shot.",
    "/images/brewing/espresso.webp",
    "Espresso machine extracting a shot of espresso.",
  ],
  [
    "Pour-over",
    "Add coffee grounds to a dripper filter, then pour hot water slowly and evenly. The brewed coffee drains into a server below.",
    "/images/brewing/pour-over-kettle.jpg",
    "Manual pour-over dripper and kettle above a glass coffee server.",
  ],
];
export const Route = createFileRoute("/guide")({ component: Guide });
function Guide() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow">A little inspiration for the kettle</p>
        <h1>
          Find your kind
          <br />
          <em>of coffee.</em>
        </h1>
        <p>
          There are many lovely ways to make a cup. Start with a method you enjoy, then make it your
          own.
        </p>
      </section>
      <section className="methods-grid">
        {methods.map(([name, description, image, imageAlt], i) => (
          <article className="method-card" key={name}>
            <img
              src={image}
              alt={imageAlt}
              loading="lazy"
              width={1200}
              height={920}
            />
            <div className="method-card-body">
              <span>0{i + 1} / BREWING METHOD</span>
              <h2>{name}</h2>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="guide-note">
        <p className="eyebrow">Keep it simple</p>
        <h2>
          Good coffee is
          <br />
          <em>your kind of coffee.</em>
        </h2>
        <p>
          Whether you enjoy traditional filter coffee, a slow pour-over or a rich espresso, discover
          a brewing method that suits your everyday ritual.
        </p>
        <Link to="/shop" className="text-link">
          Explore our coffee <ArrowRight size={15} />
        </Link>
      </section>
    </>
  );
}
