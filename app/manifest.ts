import type { MetadataRoute } from "next";
import {
  associationName,
  associationShortName,
  siteDescription,
} from "@/lib/site-content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: associationName,
    short_name: associationShortName,
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#f6faf8",
    theme_color: "#154d87",
    icons: [
      {
        src: "/icons/android-icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/apple-icon-180x180.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
