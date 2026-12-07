import { faqs, site } from "@/lib/site";
import { images } from "@/lib/photos";

type Json = Record<string, unknown>;

export default function JsonLd({ data }: { data: Json | Json[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const sameAs = Object.values(site.socials).filter(Boolean);

export function schoolSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": ["HighSchool", "EducationalOrganization"],
    "@id": `${site.url}/#school`,
    name: site.name,
    alternateName: [site.shortName, `${site.name} Ilupeju-Ekiti`, ...site.alternateNames],
    description: site.description,
    url: site.url,
    logo: `${site.url}/logo.svg`,
    image: `${site.url}${images.hero.src}`,
    telephone: site.phone,
    email: site.email,
    slogan: site.motto,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.town,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode || undefined,
      addressCountry: site.address.countryCode,
    },
    areaServed: [
      { "@type": "City", name: "Ilupeju-Ekiti" },
      { "@type": "AdministrativeArea", name: "Ekiti State" },
    ],
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`,
    sameAs: sameAs.length ? sameAs : undefined,
  };
}

export function websiteSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    inLanguage: "en-NG",
    publisher: { "@id": `${site.url}/#school` },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path === "/" ? "/" : `${it.path}/`}`,
    })),
  };
}

export function faqSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
