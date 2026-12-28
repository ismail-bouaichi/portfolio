import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects: SaaS ERP, Mobile & Web Apps",
  description:
    "Projects by Ismail Bouaichi: GT Management (SaaS ERP), Bricollano and Naqiago mobile apps, e-commerce, car rental and Odoo real estate.",
  path: "/work",
});

export default function Layout({ children }) {
  return children;
}
