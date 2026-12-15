import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Materuni — A Place to Feel",
    short_name: "Materuni",
    description: "Discover Materuni Waterfalls and the highland landscapes of Kilimanjaro, Tanzania.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "natural",
    background_color: "#171411",
    theme_color: "#171411",
    lang: "sw-TZ",
    categories: ["travel", "education", "culture"],
    icons: [
      { src: "/materuni-app-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/materuni-app-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/materuni-app-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
