import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Daniyal Ali — DANIYAL.EXE",
    short_name: "DANIYAL.EXE",
    description: "Software engineering portfolio of Daniyal Ali.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0c0a",
    theme_color: "#0b0c0a",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
