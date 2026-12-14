import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { formatPrice, products, useCart } from "@/components/storefront";
import type { ProductWeight } from "@/lib/products";
export const Route = createFileRoute("/product/$slug")({ component: ProductPage });
function ProductPage() {
  const { slug } = Route.useParams();
  const product = products.find((p) => p.id === slug);
  const [weight, setWeight] = useState<ProductWeight>("250g");
  const [activeImage, setActiveImage] = useState(product?.image ?? "");
  const [added, setAdded] = useState(false);
  const { add } = useCart();
  useEffect(() => {
    setActiveImage(product?.image ?? "");
    setWeight("250g");
    setAdded(false);
  }, [product?.id, product?.image]);
  if (!product)
    return (
      <section className="empty-state">
        <h1>Coffee not found</h1>
        <Link to="/shop">Back to coffee</Link>
      </section>
    );
  const price = product.prices[weight];
  return (
    <section className="product-detail">
      <Link to="/shop" className="text-link">
        <ArrowLeft size={15} /> Back to coffee
      </Link>
      <div className="detail-grid">
        <div>
          <div className={`detail-photo image-${product.category}`}>
            <img
              src={activeImage}
              alt={product.gallery.find((image) => image.src === activeImage)?.alt ?? product.imageAlt}
              width={1200}
              height={1600}
            />
          </div>
          <div className="product-gallery" aria-label={`${product.name} images`}>
            {product.gallery.map((image, index) => (
              <button
                key={image.src}
                type="button"
                className={`product-gallery-thumb${activeImage === image.src ? " is-selected" : ""}`}
                aria-label={`Show image ${index + 1}: ${image.alt}`}
                aria-pressed={activeImage === image.src}
                onClick={() => setActiveImage(image.src)}
              >
                <img src={image.src} alt="" loading="lazy" width={160} height={160} />
              </button>
            ))}
          </div>
        </div>
        <div className="detail-copy">
          <p className="eyebrow">
            {product.category === "beans" ? "COFFEE BEANS" : product.category === "ground" ? "GROUND COFFEE" : "FILTER COFFEE"}
          </p>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <strong className="detail-price">
            {formatPrice(price)}
          </strong>
          <label className="detail-size">
            Pack size
            <select value={weight} onChange={(e) => setWeight(e.target.value as ProductWeight)}>
              {["250g", "500g", "1kg"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <button
            className="button button-dark add-button"
            onClick={() => {
              add(product.id, weight);
              setAdded(true);
            }}
          >
            {added ? "Added to bag ✓" : "Add to bag"}
            <ArrowRight size={16} />
          </button>
          <dl className="product-information">
            <div>
              <dt>Origin</dt>
              <dd>{product.origin}</dd>
            </div>
            <div>
              <dt>Available sizes</dt>
              <dd>250g, 500g, 1kg</dd>
            </div>
            <div>
              <dt>Brewing</dt>
              <dd>{product.brewing}</dd>
            </div>
          </dl>
          <p className="sample-note">
            Product images are representative coffee imagery; product packaging images are not available.
          </p>
        </div>
      </div>
    </section>
  );
}
