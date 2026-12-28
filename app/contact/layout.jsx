import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact: Hire a Freelance Developer",
  description:
    "Contact Ismail Bouaichi, freelance Laravel, Next.js and Odoo developer in Marrakech, Morocco. Available for remote work.",
  path: "/contact",
});

export default function Layout({ children }) {
  return children;
}
