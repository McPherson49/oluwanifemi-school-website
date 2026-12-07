import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Gallery from "@/components/Gallery";
import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import { CallToAction } from "@/components/Sections";
import { site } from "@/lib/site";
import { gallery, images } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: `Photos of ${site.name}, Ilupeju-Ekiti: our students in class, cultural day, inter-house sports, graduation and everyday school life.`,
  alternates: { canonical: "/gallery" },
  openGraph: { url: "/gallery", title: `Photo Gallery | ${site.name}, Ilupeju-Ekiti` },
};

export default function GalleryPage() {
  const imageGallery = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${site.name} photo gallery`,
    image: gallery.map((g) => ({ "@type": "ImageObject", contentUrl: `${site.url}${g.src}`, caption: g.caption, description: g.alt })),
  };
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "Gallery", path: "/gallery" }]), imageGallery]} />
      <PageHeader
        crumb="Gallery"
        title="Life at our school"
        subtitle="Moments from our classrooms, cultural day, inter-house sports and graduation ceremonies at Oluwanifesimi College, Ilupeju-Ekiti."
        image={images.hero}
      />
      <section className="container-x py-24">
        <Gallery items={gallery} />
      </section>
      <CallToAction />
    </>
  );
}
