import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
export const Route = createFileRoute("/confirmation")({ component: Confirmation });
function Confirmation() {
  return (
    <section className="confirmation-page">
      <span className="confirmation-icon">
        <Check />
      </span>
      <p className="eyebrow">DEMO COMPLETE</p>
      <h1>
        A lovely little
        <br />
        <em>coffee moment.</em>
      </h1>
      <p>This is a frontend checkout preview. No order has been placed and no payment was made.</p>
      <Link to="/shop" className="button button-dark">
        Back to coffee <ArrowRight size={16} />
      </Link>
    </section>
  );
}
