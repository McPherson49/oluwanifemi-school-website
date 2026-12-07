import type { Metadata } from "next";
import { Eye, Heart, Target } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Photo from "@/components/Photo";
import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { CallToAction, Highlights, SectionHeading, ValuesMarquee } from "@/components/Sections";
import { site } from "@/lib/site";
import { images } from "@/lib/photos";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${site.name}, a secondary school in Ilupeju-Ekiti, Ekiti State, Nigeria: our story, mission, vision, core values and a welcome from our Principal.`,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: `About ${site.name}, Ilupeju-Ekiti` },
};

const pillars = [
  {
    icon: Target,
    title: "Our mission",
    text: "To provide quality, affordable secondary education that develops the intellect, character and talents of every student in a safe and disciplined environment.",
  },
  {
    icon: Eye,
    title: "Our vision",
    text: "To be a leading secondary school in Ekiti State, raising confident, responsible and God-fearing young people who excel wherever they go.",
  },
  {
    icon: Heart,
    title: "Our promise",
    text: "To treat every student as our own: to teach them well, guide them patiently and partner closely with parents and guardians.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "About", path: "/about" }])} />
      <PageHeader
        crumb="About"
        title="About Oluwanifesimi College"
        subtitle="A secondary school in the heart of Ilupeju-Ekiti, committed to academic excellence and sound moral character."
        image={images.campus}
      />

      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2 lg:py-32">
        <div>
          <SectionHeading
            eyebrow="Who we are"
            title="Rooted in Ilupeju-Ekiti, preparing students for the world"
          />
          <Reveal delay={0.1} className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            {/* TODO: replace with the school's real history (year founded, founder, growth). */}
            <p>
              {site.name} was established to give children in Ilupeju-Ekiti and the surrounding communities of Ekiti State access to
              quality secondary education close to home.
            </p>
            <p>
              We offer Junior Secondary (JSS1 – JSS3) and Senior Secondary (SSS1 – SSS3) education following the Nigerian national
              curriculum. Our teachers combine strong classroom teaching with practical work, regular assessment and personal
              mentoring.
            </p>
            <p>
              Beyond academics, we place great emphasis on discipline, respect and good character, because we believe a good
              education shapes the whole person.
            </p>
          </Reveal>
        </div>
        <Reveal direction="left" className="relative">
          <div className="relative mx-auto aspect-square max-w-lg overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl shadow-navy-900/20">
            <Photo src={images.about.src} alt={images.about.alt} fill sizes="(min-width:1024px) 512px, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </section>

      <section className="bg-navy-900 py-24">
        <Stagger className="container-x grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <StaggerItem key={p.title} as="article" className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
              <p.icon className="text-gold-400" size={32} />
              <h2 className="mt-5 font-display text-2xl font-semibold text-white">{p.title}</h2>
              <p className="mt-3 leading-relaxed text-white/70">{p.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Principal */}
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-[0.8fr_1.2fr] lg:py-32">
        <Reveal direction="right">
          <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl shadow-navy-900/20">
            <Photo src={images.principal.src} alt={images.principal.alt} fill sizes="(min-width:1024px) 448px, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <div>
          <SectionHeading eyebrow="Principal's welcome" title="A warm welcome from our Principal" />
          <Reveal delay={0.1}>
            <blockquote className="mt-6 space-y-5 border-l-4 border-gold-400 pl-6 text-lg leading-relaxed text-muted">
              <p>
                “It is my pleasure to welcome you to {site.name}. Our school is a community where students are challenged to think,
                encouraged to grow and guided to become responsible citizens.
              </p>
              <p>
                We work closely with parents to ensure that every student reaches their full potential, academically, morally and
                socially. I invite you to visit us in Ilupeju-Ekiti and see our school for yourself.”
              </p>
            </blockquote>
            {/* TODO: add the Principal's name and confirm this is their photo (public/images/principal.jpg) */}
            <p className="mt-6 font-display text-xl font-semibold text-navy-900">The Principal</p>
            <p className="text-sm text-muted">{site.name}, Ilupeju-Ekiti</p>
          </Reveal>
        </div>
      </section>

      <ValuesMarquee />

      <section className="container-x py-24 lg:py-32">
        <SectionHeading center eyebrow="What makes us different" title="A complete school experience" />
        <Highlights />
      </section>

      <CallToAction />
    </>
  );
}
