import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Resume: Full Stack & Odoo Developer",
  description:
    "Experience, education and skills of Ismail Bouaichi, full stack developer in Marrakech: Laravel, Next.js, Odoo, React Native, Python and data.",
  path: "/resume",
});

export default function Layout({ children }) {
  return children;
}
