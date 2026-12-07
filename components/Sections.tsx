import Link from "next/link";
import { ArrowRight, FlaskConical, GraduationCap, Laptop, ShieldCheck, Trophy, Users, Sparkles } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { highlights, values } from "@/lib/site";

const icons = { GraduationCap, FlaskConical, ShieldCheck, Trophy, Laptop, Users };

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${light ? "!text-gold-400" : ""}`}>{eyebrow}</p>
      <h2 className={`mt-4 font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-navy-900"}`}>
        {title}
      </h2>
      {text && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? "text-white/70" : "text-muted"}`}>{text}</p>}
    </Reveal>
  );
}

export function Highlights() {
  return (
    <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {highlights.map((h) => {
        const Icon = icons[h.icon];
        return (
          <StaggerItem
            key={h.title}
            as="article"
            className="group relative overflow-hidden rounded-3xl border border-navy-900/8 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-navy-900/10"
          >
            <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold-400/0 transition-all duration-500 group-hover:bg-gold-400/15" />
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 text-gold-400 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
              <Icon size={26} />
            </span>
            <h3 className="mt-6 font-display text-xl font-semibold text-navy-900">{h.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{h.text}</p>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}

export function ValuesMarquee() {
  const row = [...values, ...values];
  return (
    <div className="relative overflow-hidden border-y border-navy-900/10 bg-white py-6" aria-label="Our core values">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
      <ul className="flex w-max animate-marquee gap-10">
        {row.map((v, i) => (
          <li key={i} aria-hidden={i >= values.length} className="flex items-center gap-10 whitespace-nowrap font-display text-2xl text-navy-900 sm:text-3xl">
            {v}
            <Sparkles size={20} className="text-gold-500" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CallToAction() {
  return (
    <section className="container-x py-24">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-8 py-16 text-center sm:px-16 sm:py-20">
        <div aria-hidden className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl" />
        <div aria-hidden className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-navy-600/50 blur-3xl" />
        <p className="eyebrow relative justify-center !text-gold-400">Admission in progress</p>
        <h2 className="relative mx-auto mt-4 max-w-3xl font-display text-3xl leading-tight font-semibold text-white sm:text-5xl">
          Give your child the foundation for a bright future.
        </h2>
        <p className="relative mx-auto mt-5 max-w-xl text-white/70">
          Visit our campus in Ilupeju-Ekiti, meet our teachers and see why families across Ekiti State trust us with their children.
        </p>
        <div className="relative mt-9 flex flex-wrap justify-center gap-4">
          <Link href="/contact" className="group inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-4 font-bold text-navy-950 transition hover:bg-gold-300">
            Book a school visit <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
