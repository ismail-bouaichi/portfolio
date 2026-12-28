// Change this one line when the portfolio moves to its own domain.
export const SITE_URL = "https://ismaildev-portfolio.vercel.app";
export const SITE_NAME = "Ismail Bouaichi";

const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Ismail Bouaichi, Full Stack Laravel & Next.js Developer",
};

// Every page needs its own title, description and canonical address.
export function pageMetadata({ title, description, path }) {
  const fullTitle = `${title} | ${SITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}
