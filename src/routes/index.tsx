import { createFileRoute } from "@tanstack/react-router";

import { Player } from "@/components/player/Player";
import { Storefront } from "@/components/storefront/Storefront";

// One URL, two views: /?t=<track id> opens the QR audio player, anything else the storefront.
// The home route ships no og:image, so serve-time hosting can inject the project's preview.
export const Route = createFileRoute("/")({
  validateSearch: (search): { t?: string } => {
    const value = search["t"];
    if (typeof value === "string" && value.trim()) return { t: value.trim() };
    if (typeof value === "number") return { t: String(value) };
    return {};
  },
  head: () => ({
    meta: [
      { title: "TalkFirst — English you can hear and use" },
      {
        name: "description",
        content:
          "Three ESL books with QR audio, from A1 to B1. Scan the code, listen to real conversations and speak with confidence.",
      },
      { property: "og:title", content: "TalkFirst — English you can hear and use" },
      {
        property: "og:description",
        content:
          "Three ESL books with QR audio, from A1 to B1. Scan the code, listen to real conversations and speak with confidence.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t } = Route.useSearch();
  return t ? <Player trackId={t} /> : <Storefront />;
}
