import { SITE_URL } from "@/lib/seo";

export default function sitemap() {
  return ["", "/services", "/work", "/resume", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
