import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/text-pages";
export const Route = createFileRoute("/privacy")({ component: Privacy });
function Privacy() {
  return (
    <PolicyPage
      title="Privacy policy"
      eyebrow="YOUR INFORMATION"
      intro="This frontend preview does not send contact forms or checkout information to a server."
      sections={[
        [
          "Demo cart",
          "Sample cart contents are stored in local browser storage so the cart can persist between pages.",
        ],
        [
          "Forms",
          "Contact and checkout forms are demonstrations. Their information is not transmitted or saved by this website.",
        ],
        [
          "Policy updates",
          "A complete business privacy notice will be published before any live commerce or data collection begins.",
        ],
      ]}
    />
  );
}
