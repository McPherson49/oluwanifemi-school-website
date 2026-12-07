import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Quote } from "lucide-react";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Gallery from "@/components/Gallery";
import Photo from "@/components/Photo";
import Faq from "@/components/Faq";
import { Reveal } from "@/components/Reveal";
import { CallToAction, Highlights, SectionHeading, ValuesMarquee } from "@/components/Sections";
import { programs, site } from "@/lib/site";
import { gallery, images } from "@/lib/photos";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero
        background={images["hero-bg"]}
        photos={[images.hero, images["hero-2"], images["hero-3"], images["hero-4"]]}
      />

      {/* Welcome */}
      <section id="welcome" className="container-x grid items-center gap-14 py-24 lg:grid-cols-2 lg:py-32">
        <Reveal direction="right" className="relative mx-auto w-full max-w-lg">
          <div className="relative mx-auto aspect-square max-w-lg overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl shadow-navy-900/20">
            <Photo src={images.about.src} alt={images.about.alt} fill sizes="(min-width:1024px) 512px, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-8 -right-4 max-w-[16rem] rounded-2xl bg-gold-400 p-6 text-navy-950 shadow-xl sm:-right-8">
            <Quote size={22} />
            <p className="mt-2 font-display text-lg leading-snug">{site.motto}</p>
          </div>
          <div aria-hidden className="absolute -left-6 -top-6 -z-10 h-40 w-40 rounded-[2rem] border-2 border-gold-400/50" />
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Welcome to our school"
            title={<>A school where every student is <em className="text-gold-600">seen, taught and nurtured.</em></>}
            text={`${site.name} is a secondary school in Ilupeju-Ekiti, Ekiti State. We combine sound academics with discipline and moral values, so our students leave us prepared for higher education and for life.`}
          />
          <Reveal delay={0.15}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {["Junior & Senior Secondary", "Science, Arts & Commercial", "BECE, WAEC & NECO preparation", "Safe & disciplined environment"].map((t) => (
                <li key={t} className="flex items-center gap-3 font-medium text-navy-900">
                  <CheckCircle2 size={20} className="shrink-0 text-gold-500" /> {t}
                </li>
              ))}
            </ul>
            <Link href="/about" className="group mt-10 inline-flex items-center gap-2 font-bold text-navy-900">
              Read more about us
              <span className="grid h-9 w-9 place-items-center rounded-full bg-navy-900 text-white transition-transform group-hover:translate-x-1">
                <ArrowRight size={16} />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <ValuesMarquee />

      {/* Why choose us */}
      <section className="container-x py-24 lg:py-32">
        <SectionHeading
          center
          eyebrow="Why parents choose us"
          title="Everything your child needs to excel"
          text="We focus on what matters most: excellent teaching, good character and a caring environment."
        />
        <Highlights />
      </section>

      {/* Stats */}
      <section className="bg-navy-900 py-24">
        <div className="container-x">
          <SectionHeading light eyebrow="At a glance" title="Structured for success, from JSS1 to SSS3" />
          <div className="mt-12">
            <Stats />
          </div>
        </div>
      </section>

      {/* Academics preview */}
      <section className="container-x py-24 lg:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Academics" title="Our academic programmes" />
          <Reveal>
            <Link href="/academics" className="group inline-flex items-center gap-2 font-bold text-navy-900">
              View curriculum <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {programs.map((p, i) => (
            <Reveal key={p.level} delay={i * 0.12}>
              <article className="group h-full rounded-3xl border border-navy-900/10 bg-white p-8 transition-all duration-500 hover:border-gold-400 hover:shadow-2xl hover:shadow-navy-900/10 sm:p-10">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-gold-400/20 px-4 py-1.5 text-sm font-bold text-gold-600">{p.classes}</span>
                  <BookOpen className="text-navy-900/20 transition-colors group-hover:text-gold-500" size={36} />
                </div>
                <h3 className="mt-6 font-display text-3xl font-semibold text-navy-900">{p.level}</h3>
                <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery preview */}
      <section className="bg-white py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="School life" title="Life at Oluwanifesimi College" />
            <Reveal>
              <Link href="/gallery" className="group inline-flex items-center gap-2 font-bold text-navy-900">
                See full gallery <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12">
            <Gallery items={gallery} limit={6} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x grid gap-12 py-24 lg:grid-cols-[1fr_1.4fr] lg:py-32">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions parents often ask"
          text="Can't find your answer? Call or WhatsApp the school office and we'll be glad to help."
        />
        <Reveal delay={0.1}>
          <Faq />
        </Reveal>
      </section>

      <CallToAction />
    </>
  );
}
