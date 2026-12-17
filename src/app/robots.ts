import type { MetadataRoute } from "next";
import { URL_DO_SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/universo/" },
    sitemap: new URL("/sitemap.xml", URL_DO_SITE).href,
  };
}
