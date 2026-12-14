import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/text-pages";
export const Route = createFileRoute("/returns")({ component: Returns });
function Returns() {
  return (
    <PolicyPage
      title="Returns & refunds"
      eyebrow="THE PRACTICAL DETAILS"
      intro="We want every coffee experience to feel right. Our full policy will be shared before sales begin."
      sections={[
        [
          "Coffee products",
          "Please contact us if your order arrives damaged or incorrect. The process and time limits will be confirmed before launch.",
        ],
        [
          "Refunds",
          "Refund eligibility and processing times will be published once the business policy is confirmed.",
        ],
        [
          "Questions",
          "Reach out through the contact page for help. This sample storefront does not accept orders.",
        ],
      ]}
    />
  );
}
