import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCheck2, MessageCircle, Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Photo from "@/components/Photo";
import Faq from "@/components/Faq";
import JsonLd, { breadcrumbSchema, faqSchema } from "@/components/JsonLd";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/Sections";
import { admissionSteps, requirements, site } from "@/lib/site";
import { images } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Admissions: How to Apply",
  description: `Admission into ${site.name}, Ilupeju-Ekiti is ongoing for JSS1 – SSS2. See how to apply, the entrance requirements and the documents you need.`,
  alternates: { canonical: "/admissions" },
  openGraph: { url: "/admissions", title: `Admission into ${site.name}, Ilupeju-Ekiti` },
};

export default function AdmissionsPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema([{ name: "Admissions", path: "/admissions" }]), faqSchema()]} />
      <PageHeader
        crumb="Admissions"
        title="Admission is now in progress"
        subtitle="We welcome new students into JSS1 – SSS2. Here's everything you need to know to secure a place for your child."
        image={images.admissions}
      />

      {/* Steps */}
      <section className="container-x py-24 lg:py-32">
        <SectionHeading center eyebrow="How to apply" title="Five simple steps to join us" />
        <Stagger as="ol" className="relative mt-16 grid gap-6 md:grid-cols-5">
          <div aria-hidden className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent md:block" />
          {admissionSteps.map((s, i) => (
            <StaggerItem key={s.title} as="li" className="relative text-center">
              <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border-4 border-cream bg-navy-900 font-display text-2xl font-semibold text-gold-400 shadow-lg">
                {i + 1}
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-navy-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Requirements */}
      <section className="bg-white py-24 lg:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal direction="right" className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl shadow-navy-900/20">
            <Photo src={images.admissions.src} alt={images.admissions.alt} fill sizes="(min-width:1024px) 448px, 100vw" className="object-cover" />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Requirements" title="Documents to bring" text="Please submit the following along with the completed admission form:" />
            <Stagger as="ul" className="mt-8 space-y-3">
              {requirements.map((r) => (
                <StaggerItem key={r} as="li" className="flex items-start gap-3 rounded-2xl bg-cream px-5 py-4 text-navy-900">
                  <FileCheck2 className="mt-0.5 shrink-0 text-gold-500" size={20} /> {r}
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-4">
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-4 font-bold text-white transition hover:bg-navy-700">
                <Phone size={18} /> Call the school
              </a>
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello ${site.name}, I would like to make enquiries about admission.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 px-7 py-4 font-semibold text-navy-900 transition hover:border-gold-400"
              >
                <MessageCircle size={18} /> WhatsApp us
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x grid gap-12 py-24 lg:grid-cols-[1fr_1.4fr] lg:py-32">
        <div>
          <SectionHeading eyebrow="FAQ" title="Admission questions" />
          <Reveal delay={0.1}>
            <Link href="/contact" className="group mt-8 inline-flex items-center gap-2 font-bold text-navy-900">
              Ask us anything <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Faq />
        </Reveal>
      </section>
    </>
  );
}
