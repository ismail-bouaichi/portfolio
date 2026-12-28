import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import  Header  from "@/components/Header";
import PageTransition from "@/components/PageTransition";
import StairTransition from "@/components/StairTransition";
import StarBackground from "@/components/StarsBackground";
import { LanguageProvider } from "@/context/LanguageContext";
import { SITE_NAME, SITE_URL, pageMetadata } from "@/lib/seo";

const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight:["100","200","300","400","500","600","700","800"],
  variable:'--font-jetbrainsMono'
});

const title = "Full Stack Laravel & Next.js Developer";
const description =
  "Ismail Bouaichi, full stack developer in Marrakech. I build ERP, SaaS and business apps with Laravel, Next.js and Odoo. Available for remote freelance work.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata({ title, description, path: "/" }),
  title: { absolute: `${SITE_NAME} | ${title}` },
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
};

// Tells search engines who this site is about.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/assets/the_best_one.png`,
      jobTitle: "Full Stack Developer",
      description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Marrakech",
        addressCountry: "MA",
      },
      knowsAbout: ["Laravel", "Next.js", "React Native", "Odoo", "ERP", "SaaS", "Python"],
      sameAs: [
        "https://github.com/ismail-bouaichi",
        "https://www.linkedin.com/in/ismail-bouaichi-971714291/",
        "https://x.com/Ismail62331676",
        "https://www.facebook.com/ismail.bouaichi/",
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={jetbrainsMono.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <Header />
          <StairTransition/>
          <PageTransition>
            <StarBackground />
            {children}
          </PageTransition>
        </LanguageProvider>
        </body>
    </html>
  );
}
