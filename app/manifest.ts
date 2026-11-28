import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "I cooked this",
    short_name: "I cooked this",
    description:
      "Pantry-first recipe search with allergen filtering, streaks, and chef levels.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#E85D4C",
    icons: [
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
