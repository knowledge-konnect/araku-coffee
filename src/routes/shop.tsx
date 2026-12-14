import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ProductCard, products } from "@/components/storefront";
const categories = [
  ["all", "All"],
  ["beans", "Coffee Beans"],
  ["ground", "Ground Coffee"],
  ["filter", "Filter Coffee"],
] as const;
const shopDescriptions: Record<string, string> = {
  "araku-coffee-beans":
    "Whole roasted coffee beans. Grind them to suit your preferred brewing method.",
  "araku-coffee-powder": "Ready-ground coffee for convenient everyday brewing.",
  "araku-south-indian-filter-coffee":
    "Coffee powder intended for traditional South Indian filter coffee preparation.",
};
export const Route = createFileRoute("/shop")({ component: Shop });
function Shop() {
  const [category, setCategory] = useState("all");
  const shown = products.filter((p) => category === "all" || p.category === category);
  return (
    <>
      <section className="page-hero shop-hero">
        <p className="eyebrow">THE VANAM COFFEE COLLECTION</p>
        <h1>
          A slower kind
          <br />
          <em>of everyday.</em>
        </h1>
        <p>Explore three coffee formats, each available in three pack sizes.</p>
      </section>
      <section className="shop-section shop-page">
        <div className="shop-tools">
          <div className="filter-tabs">
            {categories.map(([key, label]) => (
              <button
                key={key}
                className={category === key ? "selected" : ""}
                onClick={() => setCategory(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="product-grid">
          {shown.map((p) => (
            <ProductCard
              key={p.id}
              product={
                p.category === "filter"
                  ? {
                      ...p,
                      image: "/images/products/filter-coffee-powder-filter.png",
                      imageAlt:
                        "Representative coffee powder beside a traditional South Indian filter; not product packaging",
                    }
                  : p
              }
              description={shopDescriptions[p.id] ?? p.description}
              showOrigin={false}
            />
          ))}
        </div>
        <p className="sample-note">Prices shown are sample prices and can be updated when confirmed.</p>
      </section>
    </>
  );
}

