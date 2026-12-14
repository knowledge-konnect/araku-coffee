import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { formatPrice, useCart } from "@/components/storefront";
export const Route = createFileRoute("/checkout")({ component: Checkout });
function Checkout() {
  const { subtotal, clear, cart } = useCart();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  if (!cart.length)
    return (
      <section className="content-page">
        <h1>Nothing in your bag yet.</h1>
        <Link to="/shop">Explore coffee</Link>
      </section>
    );
  return (
    <section className="content-page">
      <p className="eyebrow">A FRONTEND DEMONSTRATION</p>
      <h1>
        Checkout<span className="title-period">.</span>
      </h1>
      <div className="checkout-layout">
        <form
          className="checkout-form"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            if (!form.reportValidity()) {
              setError("Please complete the required fields.");
              return;
            }
            clear();
            void navigate({ to: "/confirmation" });
          }}
        >
          <p className="sample-note">
            <LockKeyhole size={14} /> This demo does not collect or submit your information.
          </p>
          <label>
            Full name
            <input name="name" required autoComplete="name" placeholder="Your name" />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
            />
          </label>
          <label>
            Delivery address
            <textarea
              name="address"
              required
              autoComplete="street-address"
              placeholder="Street, city, postal code"
              rows={3}
            />
          </label>
          <label>
            Phone (optional)
            <input name="phone" type="tel" autoComplete="tel" placeholder="+91" />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="button button-dark" type="submit">
            Place sample order <ArrowRight size={16} />
          </button>
          <p className="sample-note">No order will be placed and no payment will be taken.</p>
        </form>
        <aside className="cart-summary">
          <span>Sample subtotal</span>
          <strong>{formatPrice(subtotal)}</strong>
          <p>{cart.reduce((n, l) => n + l.quantity, 0)} sample item(s)</p>
        </aside>
      </div>
    </section>
  );
}
