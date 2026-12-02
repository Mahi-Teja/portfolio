import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mahi Teja Neeli — Full-Stack Engineer",
    short_name: "Mahi Teja",
    description:
      "Portfolio of Mahi Teja Neeli, full-stack engineer and software developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
  };
}
