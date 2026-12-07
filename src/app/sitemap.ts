import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.RENDER_EXTERNAL_URL ||
    process.env.NEXTAUTH_URL ||
    "https://excellencedewas.mpboard.school";

  const routes = [
    "",
    "/about",
    "/principal-desk",
    "/academics",
    "/admissions",
    "/infrastructure",
    "/faculty",
    "/achievements",
    "/gallery",
    "/notices",
    "/calendar",
    "/results",
    "/mandatory-disclosure",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/notices" ? "daily" : "monthly",
    priority: route === "" ? 1.0 : route === "/mandatory-disclosure" ? 0.9 : 0.8,
  }));
}

