import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/text-pages";
export const Route = createFileRoute("/terms")({ component: Terms });
function Terms() {
  return (
    <PolicyPage
      title="Terms & conditions"
      eyebrow="PLEASE READ"
      intro="This site is a frontend demonstration for VANAM COFFEE CO."
      sections={[
        [
          "Sample catalog",
          "Products, product descriptions, pack sizes, and prices are sample content and do not constitute an offer for sale.",
        ],
        [
          "No transactions",
          "The cart and checkout are demonstrations. No order, payment, or shipment is created.",
        ],
        [
          "Business terms",
          "Final terms will be published and reviewed by the business before the storefront accepts orders.",
        ],
      ]}
    />
  );
}
