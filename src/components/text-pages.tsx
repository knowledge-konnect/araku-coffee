import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
export function PolicyPage({
  title,
  eyebrow,
  intro,
  sections,
}: {
  title: string;
  eyebrow: string;
  intro: string;
  sections: [string, string][];
}) {
  return (
    <section className="content-page policy-page">
      <p className="eyebrow">{eyebrow}</p>
      <h1>
        {title}
        <span className="title-period">.</span>
      </h1>
      <p className="page-lede">{intro}</p>
      <div className="policy-sections">
        {sections.map(([heading, body]) => (
          <article key={heading}>
            <h2>{heading}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <Link to="/contact" className="text-link">
        Questions? Contact us <ArrowRight size={15} />
      </Link>
    </section>
  );
}
