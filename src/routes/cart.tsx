import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { formatPrice, products, useCart } from "@/components/storefront";
export const Route = createFileRoute("/cart")({ component: CartPage });
function CartPage() {
  const { cart, subtotal, update } = useCart();
  return (
    <section className="content-page">
      <p className="eyebrow">YOUR LITTLE COFFEE CORNER</p>
      <h1>
        Your bag<span className="title-period">.</span>
      </h1>
      <p className="sample-note">A frontend sample cart. Checkout is only a demonstration.</p>
      {!cart.length ? (
        <div className="empty-state">
          <p>Your bag is waiting for its first coffee.</p>
          <Link className="button button-dark" to="/shop">
            Explore coffee <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-lines">
            {cart.map((line) => {
              const p = products.find((item) => item.id === line.productId)!;
              const unit = p.prices[line.weight];
              return (
                <article className="cart-line" key={`${line.productId}-${line.weight}`}>
                  <img src={p.image} alt={p.imageAlt} loading="lazy" width={1200} height={1600} />
                  <div className="cart-line-info">
                    <span>
                      {p.category === "beans" ? "Coffee Beans" : p.category === "ground" ? "Ground Coffee" : "Filter Coffee"} · {line.weight}
                    </span>
                    <h2>{p.name}</h2>
                    <strong>{formatPrice(unit)}</strong>
                  </div>
                  <div className="quantity-control">
                    <button
                      aria-label="Decrease quantity"
                      onClick={() => update(p.id, line.weight, line.quantity - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{line.quantity}</span>
                    <button
                      aria-label="Increase quantity"
                      onClick={() => update(p.id, line.weight, line.quantity + 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    className="remove-button"
                    aria-label={`Remove ${p.name}`}
                    onClick={() => update(p.id, line.weight, 0)}
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              );
            })}
          </div>
          <aside className="cart-summary">
            <span>Subtotal</span>
            <strong>{formatPrice(subtotal)}</strong>
            <p>Sample total · shipping and payment are not included.</p>
            <Link className="button button-dark" to="/checkout">
              Continue to checkout <ArrowRight size={16} />
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
