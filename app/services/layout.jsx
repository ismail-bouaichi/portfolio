import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Web, SaaS & Mobile Development Services",
  description:
    "Freelance development services: business apps and SaaS with Laravel and Next.js, frontend, backend and React Native mobile apps. Fully remote.",
  path: "/services",
});

export default function Layout({ children }) {
  return children;
}
