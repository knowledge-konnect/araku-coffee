export type ProductCategory = "beans" | "ground" | "filter";
export type ProductWeight = "250g" | "500g" | "1kg";
export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  /** Sample INR prices; update this map when confirmed prices are available. */
  prices: Record<ProductWeight, number>;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  origin: string;
  brewing: string;
};

// Sample frontend catalog. Replace the editable prices and descriptions when confirmed.
export const products: Product[] = [
  {
    id: "araku-coffee-beans",
    name: "Araku Coffee Beans",
    category: "beans",
    description: "Whole roasted coffee beans. Grind them to suit your chosen brewing method.",
    prices: { "250g": 480, "500g": 880, "1kg": 1_600 },
    image: "/images/products/roasted-beans-macro.webp",
    imageAlt: "Close view of freshly roasted whole coffee beans",
    gallery: [
      {
        src: "/images/products/roasted-beans-macro.webp",
        alt: "Close view of whole coffee beans",
      },
      {
        src: "/images/products/roasted-beans-pile.webp",
        alt: "Whole coffee beans in a pile",
      },
      {
        src: "/images/why/grinding-beans.webp",
        alt: "Coffee beans being prepared for grinding",
      },
    ],
    origin: "Product origin details to be confirmed",
    brewing: "Grind the beans to suit your brewing equipment and method.",
  },
  {
    id: "araku-coffee-powder",
    name: "Araku Ground Coffee",
    category: "ground",
    description: "General-purpose ground coffee. Grind size and method-specific suitability are to be confirmed.",
    prices: { "250g": 400, "500g": 740, "1kg": 1_360 },
    image: "/images/products/ground-coffee-bowl.webp",
    imageAlt: "Freshly ground coffee powder in a bowl",
    gallery: [
      {
        src: "/images/products/ground-coffee-bowl.webp",
        alt: "Ground coffee powder in a bowl",
      },
      {
        src: "/images/story/preparing-filter-coffee.webp",
        alt: "Ground coffee being measured for brewing",
      },
      {
        src: "/images/brewing/south-indian-filter.webp",
        alt: "South Indian filter coffee preparation",
      },
    ],
    origin: "Product origin details to be confirmed",
    brewing: "General-purpose ground coffee. Its grind size and suitability for specific brewing methods are to be confirmed.",
  },
  {
    id: "araku-south-indian-filter-coffee",
    name: "Araku South Indian Filter Coffee",
    category: "filter",
    description: "Coffee powder intended for traditional South Indian filter coffee preparation.",
    prices: { "250g": 420, "500g": 780, "1kg": 1_440 },
    image: "/images/story/preparing-filter-coffee.webp",
    imageAlt: "Representative image of ground coffee being added during preparation; not product packaging",
    gallery: [
      { src: "/images/story/preparing-filter-coffee.webp", alt: "Ground coffee being added during preparation" },
      { src: "/images/products/ground-coffee-bowl.webp", alt: "Ground coffee powder in a bowl" },
      { src: "/images/brewing/south-indian-filter.webp", alt: "Prepared South Indian filter coffee" },
    ],
    origin: "Product origin details to be confirmed",
    brewing: "Intended for traditional South Indian filter coffee preparation. Follow the instructions for your filter when available.",
  },
];

export const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;
