import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/text-pages";
export const Route = createFileRoute("/shipping")({ component: Shipping });
function Shipping() {
  return (
    <PolicyPage
      title="Shipping policy"
      eyebrow="THE PRACTICAL DETAILS"
      intro="A clear, considered delivery experience is part of a good coffee ritual."
      sections={[
        [
          "Delivery timing",
          "Shipping timelines and service areas will be published here once confirmed by the business.",
        ],
        [
          "Delivery charges",
          "Any shipping charges will be shown before checkout when ordering is available.",
        ],
        [
          "Need a hand?",
          "For delivery questions, please use the contact page. Contact details are illustrative until confirmed.",
        ],
      ]}
    />
  );
}
