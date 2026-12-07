import type { Metadata } from "next";
import { Atom, BookOpenText, Briefcase, CalendarCheck, ClipboardCheck, Medal, Music, School, Trophy } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import JsonLd, { breadcrumbSchema } from "@/components/JsonLd";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { CallToAction, SectionHeading } from "@/components/Sections";
import { programs, site } from "@/lib/site";
import { images } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Academics: JSS & SSS Curriculum",
  description: `Junior Secondary (JSS1–JSS3) and Senior Secondary (SSS1–SSS3) programmes at ${site.name}, Ilupeju-Ekiti. Science, Arts and Commercial departments with full BECE, WAEC and NECO preparation.`,
  alternates: { canonical: "/academics" },
  openGraph: { url: "/academics", title: `Academics at ${site.name}, Ilupeju-Ekiti` },
};

const stageIcons = [School, Atom, BookOpenText, Briefcase];

const extras = [
  { icon: Trophy, title: "Sports & athletics", text: "Football, athletics and inter-house sports competitions." },
  { icon: Music, title: "Cultural & creative arts", text: "Cultural day, drama, music and creative activities." },
  { icon: Medal, title: "Clubs & societies", text: "Debate, press, JETS science club, and literary & debating society." },
  { icon: ClipboardCheck, title: "Leadership", text: "Prefect roles and class leadership that build responsibility." },
];

export default function AcademicsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Academics", path: "/academics" }])} />
      <PageHeader
        crumb="Academics"
        title="Academics built for excellence"
        subtitle="A rich curriculum from JSS1 to SSS3, delivered by dedicated teachers and backed by thorough exam preparation."
        image={images.about}
      />

      {/* Stages */}
      <section className="container-x py-24 lg:py-32">
        <SectionHeading center eyebrow="Our programmes" title="Junior and Senior Secondary programmes" />
        <div className="mt-16 space-y-6">
          {programs.map((p, i) => {
            const Icon = stageIcons[i];
            return (
              <Reveal key={p.level} delay={0.05}>
                <article className="grid gap-8 rounded-[2rem] border border-navy-900/10 bg-white p-8 transition-shadow duration-500 hover:shadow-2xl hover:shadow-navy-900/10 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 text-gold-400">
                        <Icon size={26} />
                      </span>
                      <span className="rounded-full bg-gold-400/20 px-4 py-1.5 text-sm font-bold text-gold-600">{p.classes}</span>
                    </div>
                    <h2 className="mt-6 font-display text-3xl font-semibold text-navy-900">{p.level}</h2>
                    <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>
                  </div>
                  <Stagger as="ul" className="grid content-center gap-3 sm:grid-cols-2">
                    {p.subjects.map((s) => (
                      <StaggerItem key={s} as="li" className="flex items-center gap-3 rounded-2xl bg-cream px-5 py-3.5 font-medium text-navy-900">
                        <span className="h-2 w-2 shrink-0 rounded-full bg-gold-500" /> {s}
                      </StaggerItem>
                    ))}
                  </Stagger>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Assessment */}
      <section className="container-x pb-24 lg:pb-32">
        <div className="grid gap-10 rounded-[2rem] bg-navy-900 p-8 sm:p-14 lg:grid-cols-2">
          <SectionHeading
            light
            eyebrow="Examination preparation"
            title="Students who walk into exams with confidence"
            text="Continuous assessment, weekly tests, revision classes and mock exams prepare students thoroughly for national examinations. Parents receive a detailed report every term."
          />
          <Stagger className="grid gap-4 self-center">
            {[
              ["BECE", "Basic Education Certificate Examination, taken at the end of JSS3."],
              ["WAEC (WASSCE)", "West African Senior School Certificate Examination, taken in SSS3."],
              ["NECO (SSCE)", "National Examinations Council Senior School Certificate, taken in SSS3."],
            ].map(([t, d]) => (
              <StaggerItem key={t} className="flex gap-4 rounded-2xl bg-white/5 p-5">
                <CalendarCheck className="mt-1 shrink-0 text-gold-400" />
                <div>
                  <p className="font-display text-xl text-white">{t}</p>
                  <p className="mt-1 text-sm text-white/65">{d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Extra-curricular */}
      <section className="container-x pb-8">
        <SectionHeading center eyebrow="Beyond the classroom" title="Extra-curricular activities" />
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {extras.map((e) => (
            <StaggerItem key={e.title} as="article" className="rounded-3xl border border-navy-900/10 bg-white p-7 text-center transition hover:-translate-y-1 hover:shadow-xl">
              <e.icon className="mx-auto text-gold-500" size={34} />
              <h3 className="mt-4 font-display text-lg font-semibold text-navy-900">{e.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{e.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <CallToAction />
    </>
  );
}
