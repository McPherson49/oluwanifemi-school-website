"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ChevronDown, MapPin, Sparkles } from "lucide-react";
import Photo from "./Photo";
import { site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;
const headline = ["Raising", "bright", "minds", "with", "strong", "character."];

type Img = { src: string; alt: string };

export default function Hero({ photos, background }: { photos: Img[]; background: Img }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const colA = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const colB = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const [p1, p2, p3, p4] = photos;

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-navy-950">
      {/* background photo: slow zoom-in on load + parallax on scroll */}
      <motion.div aria-hidden style={{ y: bgY }} className="absolute inset-0 -z-20">
        <motion.div
          initial={{ scale: 1.25, opacity: 0 }}
          animate={{ scale: 1.1, opacity: 1 }}
          transition={{ duration: 2.4, ease }}
          className="relative h-full w-full"
        >
          <Photo src={background.src} alt="" fill priority sizes="100vw" className="object-cover object-[center_30%]" />
        </motion.div>
      </motion.div>

      {/* overlays keep the text readable over the photo */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/55 to-navy-950/10" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-navy-950/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950/80 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(242,201,76,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(42,79,174,0.45),transparent_60%)]" />
      </div>

      <div className="container-x grid items-center gap-14 pb-20 pt-32 lg:min-h-svh lg:grid-cols-[1.05fr_1fr] lg:pt-28">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300 backdrop-blur"
          >
            <MapPin size={14} /> Secondary School · Ilupeju-Ekiti
          </motion.p>

          <h1 className="mt-6 font-display text-[2.5rem] leading-[1.06] font-semibold tracking-tight text-white sm:text-6xl xl:text-7xl">
            <span className="sr-only">{site.name}, secondary school in Ilupeju-Ekiti: </span>
            {headline.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
                <motion.span
                  className={`inline-block ${i === 2 ? "italic text-gold-400" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.35 + i * 0.07, ease }}
                >
                  {w}
                  {i < headline.length - 1 && " "}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
          >
            {site.name} gives every student in Ilupeju-Ekiti a quality secondary education: dedicated teachers, a disciplined
            environment and the preparation needed to excel in BECE, WAEC and NECO.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.15, ease }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link
              href="/admissions"
              className="group inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-4 font-bold text-navy-950 shadow-xl shadow-gold-500/25 transition hover:bg-gold-300"
            >
              Enrol your child
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              See school life
            </Link>
          </motion.div>
        </motion.div>

        {/* Photo collage */}
        <div className="relative mx-auto grid w-full max-w-[34rem] grid-cols-2 gap-4 sm:gap-5">
          <motion.div style={{ y: colA }} className="grid gap-4 pt-10 sm:gap-5">
            <CollageTile img={p1} delay={0.5} rotate={-3} />
            <CollageTile img={p3} delay={0.8} rotate={2} />
          </motion.div>
          <motion.div style={{ y: colB }} className="grid gap-4 sm:gap-5">
            <CollageTile img={p2} delay={0.65} rotate={3} />
            <CollageTile img={p4} delay={0.95} rotate={-2} />
          </motion.div>

          {/* floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 1.4, ease }}
            className="absolute -left-3 bottom-8 z-10 sm:-left-8"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-2xl bg-white p-4 pr-6 shadow-2xl shadow-navy-950/40"
            >
              <p className="flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-gold-600">
                <Sparkles size={12} /> Now enrolling
              </p>
              <p className="mt-1 font-display text-xl font-semibold text-navy-900">JSS1 – SSS2</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#welcome"
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ opacity: { delay: 1.8 }, y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/70 lg:block"
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  );
}

function CollageTile({ img, delay, rotate }: { img?: Img; delay: number; rotate: number }) {
  if (!img) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotate: 0, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, rotate, scale: 1 }}
      whileHover={{ rotate: 0, scale: 1.04 }}
      transition={{ duration: 1, delay, ease }}
      className="relative aspect-square overflow-hidden rounded-3xl border-4 border-white/90 bg-navy-800 shadow-2xl shadow-navy-950/50"
    >
      <Photo src={img.src} alt={img.alt} fill priority sizes="(min-width:1024px) 260px, 45vw" className="object-cover" />
    </motion.div>
  );
}
