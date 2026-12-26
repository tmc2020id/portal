import type { MetadataRoute } from "next";
import { tmdProductPath, tmdProducts } from "@/data/tmd-products";
import { localizeHref } from "@/i18n/config";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://tmcsmart.com";

const routes = [
  "/",
  "/about-us",
  "/products",
  ...tmdProducts.map((product) => tmdProductPath(product.slug)),
  "/services",
  "/special-orders",
  "/contact",
  "/faq",
  "/terms-of-use",
  "/privacy-policy",
  "/return-policy",
  "/shipping-policy",
  "/cookie-policy",
  "/data-deletion",
  "/legal",
];

const absolute = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: absolute(localizeHref("ar", route)),
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.includes("policy") || route.includes("terms") || route === "/legal" || route === "/data-deletion" ? 0.7 : 0.8,
    alternates: {
      languages: {
        ar: absolute(localizeHref("ar", route)),
        en: absolute(localizeHref("en", route)),
      },
    },
  }));
}
