import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/Sections";
import { fullAddress, site } from "@/lib/site";
import { images } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${site.name}, Ilupeju-Ekiti, Ekiti State. Phone, WhatsApp, email, office hours and directions to the school.`,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: `Contact ${site.name}, Ilupeju-Ekiti` },
};

export default function ContactPage() {
  const cards = [
    { icon: MapPin, title: "Visit us", lines: [fullAddress], href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}` },
    { icon: Phone, title: "Call us", lines: [site.phone], href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: MessageCircle, title: "WhatsApp", lines: ["Chat with the school office"], href: `https://wa.me/${site.whatsapp}` },
    { icon: Mail, title: "Email", lines: [site.email], href: `mailto:${site.email}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Contact", path: "/contact" }])} />
      <PageHeader
        crumb="Contact"
        title="We'd love to hear from you"
        subtitle="Have a question about admission, fees or school life? Reach out or visit us in Ilupeju-Ekiti."
        image={images.campus}
      />

      <section className="container-x py-24">
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <StaggerItem key={c.title}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex h-full flex-col rounded-3xl border border-navy-900/10 bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-400 hover:shadow-2xl hover:shadow-navy-900/10"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-900 text-gold-400 transition-transform group-hover:scale-110">
                  <c.icon size={22} />
                </span>
                <h2 className="mt-5 font-display text-xl font-semibold text-navy-900">{c.title}</h2>
                {c.lines.map((l) => (
                  <p key={l} className="mt-1 break-words text-muted">{l}</p>
                ))}
              </a>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading eyebrow="Send a message" title="Enquiries & school visits" text="Fill in the form and we'll get back to you as soon as possible." />
            <Reveal delay={0.1} className="mt-8 flex items-center gap-3 rounded-2xl bg-white p-5 text-navy-900">
              <Clock className="shrink-0 text-gold-500" />
              <span>
                <strong className="block">Office hours</strong>
                {site.officeHours}
              </span>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="container-x pb-24">
        <Reveal className="overflow-hidden rounded-[2rem] border border-navy-900/10 shadow-xl">
          <iframe
            title={`Map showing ${site.name}, Ilupeju-Ekiti`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
            className="h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </section>
    </>
  );
}
