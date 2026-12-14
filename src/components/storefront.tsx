/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, ShoppingBag, X } from "lucide-react";
import { formatPrice, products, type Product, type ProductWeight } from "@/lib/products";

type CartLine = { productId: string; weight: ProductWeight; quantity: number };
type CartApi = {
  cart: CartLine[];
  count: number;
  subtotal: number;
  add: (id: string, weight: CartLine["weight"]) => void;
  update: (id: string, weight: CartLine["weight"], quantity: number) => void;
  clear: () => void;
};
const CartContext = createContext<CartApi | null>(null);
const weights: ProductWeight[] = ["250g", "500g", "1kg"];
const policyLinks = [
  { to: "/shipping", label: "Shipping" },
  { to: "/returns", label: "Returns & refunds" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
] as const;
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("CartProvider is missing");
  return value;
}
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartHydrated, setCartHydrated] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("araku-sample-cart");
      if (saved) {
        const savedLines = JSON.parse(saved) as unknown;
        if (Array.isArray(savedLines)) {
          setCart(
            savedLines.filter(
              (line): line is CartLine =>
                !!line &&
                typeof line.productId === "string" &&
                products.some((product) => product.id === line.productId) &&
                weights.includes(line.weight) &&
                Number.isInteger(line.quantity) &&
                line.quantity > 0,
            ),
          );
        }
      }
    } catch {
      localStorage.removeItem("araku-sample-cart");
    } finally {
      setCartHydrated(true);
    }
  }, []);
  useEffect(() => {
    if (!cartHydrated) return;
    localStorage.setItem("araku-sample-cart", JSON.stringify(cart));
  }, [cart, cartHydrated]);
  const api = useMemo<CartApi>(() => {
    const count = cart.reduce((sum, line) => sum + line.quantity, 0);
    const subtotal = cart.reduce(
      (sum, line) =>
        sum +
        (products.find((p) => p.id === line.productId)?.prices[line.weight] ?? 0) * line.quantity,
      0,
    );
    return {
      cart,
      count,
      subtotal,
      add: (id, weight) =>
        setCart((old) => {
          const found = old.find((line) => line.productId === id && line.weight === weight);
          return found
            ? old.map((line) => (line === found ? { ...line, quantity: line.quantity + 1 } : line))
            : [...old, { productId: id, weight, quantity: 1 }];
        }),
      update: (id, weight, quantity) =>
        setCart((old) =>
          quantity < 1
            ? old.filter((line) => line.productId !== id || line.weight !== weight)
            : old.map((line) =>
                line.productId === id && line.weight === weight ? { ...line, quantity } : line,
              ),
        ),
      clear: () => setCart([]),
    };
  }, [cart]);
  return <CartContext.Provider value={api}>{children}</CartContext.Provider>;
}

export function SiteFrame({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isShopActive = pathname === "/shop" || pathname.startsWith("/product/");
  const close = () => setOpen(false);
  return (
    <div className="site-shell">
      <div className="announcement-bar">
        A little piece of Araku, wherever you are. <span>✳</span>
      </div>
      <header className="site-header">
        <Link to="/" className="wordmark" aria-label="Vanam Coffee Co. home" onClick={close}>
          <img className="brand-logo" src="/brand/vanam-horizontal.svg" alt="" />
        </Link>
        <button
          className="mobile-menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="primary-navigation"
          className={`primary-navigation${open ? " is-open" : ""}`}
          aria-label="Main navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape") close();
          }}
        >
          <Link to="/" className={pathname === "/" ? "active" : ""} aria-current={pathname === "/" ? "page" : undefined} onClick={close}>
            Home
          </Link>
          <Link
            to="/shop"
            className={isShopActive ? "active" : ""}
            aria-current={isShopActive ? "page" : undefined}
            onClick={close}
          >
            Shop
          </Link>
          <Link
            to="/story"
            className={pathname === "/story" ? "active" : ""}
            aria-current={pathname === "/story" ? "page" : undefined}
            onClick={close}
          >
            Our Story
          </Link>
          <Link
            to="/guide"
            className={pathname === "/guide" ? "active" : ""}
            aria-current={pathname === "/guide" ? "page" : undefined}
            onClick={close}
          >
            Coffee Guide
          </Link>
          <Link
            to="/contact"
            className={pathname === "/contact" ? "active" : ""}
            aria-current={pathname === "/contact" ? "page" : undefined}
            onClick={close}
          >
            Contact
          </Link>
          <Link
            to="/cart"
            className={`nav-shop-link${pathname === "/cart" ? " active" : ""}`}
            aria-current={pathname === "/cart" ? "page" : undefined}
            onClick={close}
          >
            <ShoppingBag size={16} /> Bag ({count})
          </Link>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="footer-main">
          <Link to="/" className="footer-wordmark" aria-label="Vanam Coffee Co. home">
            <img className="brand-logo brand-logo-full" src="/brand/vanam-primary-dark.svg" alt="" />
          </Link>
          <p>
            <small>Premium Coffee from Araku Valley, Andhra Pradesh.</small>
          </p>
          <div className="footer-links">
            <Link to="/shop">Shop coffee</Link>
            <Link to="/story">Our story</Link>
            <Link to="/guide">Coffee guide</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
        <div className="footer-policies">
          {policyLinks.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
          <span>Sample storefront · No real orders or payments</span>
        </div>
        <div className="footer-bottom">
          <span>VANAM COFFEE CO.</span>
          <span>Araku Valley · Andhra Pradesh, India</span>
        </div>
      </footer>
    </div>
  );
}

export function ProductCard({
  product,
  description = product.description,
  showOrigin = true,
}: {
  product: Product;
  description?: string;
  showOrigin?: boolean;
}) {
  const [weight, setWeight] = useState<CartLine["weight"]>("250g");
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  const price = product.prices[weight];
  return (
    <article className="product-card">
      <Link to="/product/$slug" params={{ slug: product.id }} className="product-photo">
        <img
          className={`product-image-${product.category}`}
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          width={1200}
          height={1600}
        />
        <span className="sample-tag">Representative imagery</span>
      </Link>
      <div className="product-meta">
        <span>{product.category === "beans" ? "COFFEE BEANS" : product.category === "ground" ? "GROUND COFFEE" : "FILTER COFFEE"}</span>
        {showOrigin && <span>{product.origin}</span>}
      </div>
      <h3>
        <Link to="/product/$slug" params={{ slug: product.id }}>
          {product.name}
        </Link>
      </h3>
      <p>{description}</p>
      <div className="product-controls">
        <label>
          Pack size
          <select value={weight} onChange={(e) => setWeight(e.target.value as CartLine["weight"])}>
            {["250g", "500g", "1kg"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <strong>{formatPrice(price)}</strong>
      </div>
      <button
        className="button button-dark add-button"
        onClick={() => {
          add(product.id, weight);
          setAdded(true);
          window.setTimeout(() => setAdded(false), 1500);
        }}
      >
        {added ? "Added to bag ✓" : "Add to bag"}
        <ArrowRight size={15} />
      </button>
      <Link
        to="/product/$slug"
        params={{ slug: product.id }}
        className="text-link product-details-link"
      >
        View details <ArrowRight size={14} />
      </Link>
    </article>
  );
}
export { products, formatPrice };
