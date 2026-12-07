"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import Photo from "./Photo";

const ease = [0.22, 1, 0.36, 1] as const;

export default function PageHeader({
  title,
  subtitle,
  crumb,
  image,
}: {
  title: string;
  subtitle: string;
  crumb: string;
  image: { src: string; alt: string };
}) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pb-20 pt-40 sm:pb-28 sm:pt-48">
      <motion.div
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.45 }}
        transition={{ duration: 1.8, ease }}
        className="absolute inset-0 -z-20"
      >
        <Photo src={image.src} alt="" fill priority sizes="100vw" className="scale-110 object-cover blur-[3px]" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950/70 via-navy-950/80 to-navy-950" />
      <div className="container-x">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <ol className="flex items-center gap-1.5 text-sm text-white/60">
            <li>
              <Link href="/" className="hover:text-gold-300">Home</Link>
            </li>
            <li aria-hidden><ChevronRight size={14} /></li>
            <li aria-current="page" className="text-gold-300">{crumb}</li>
          </ol>
        </motion.nav>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
          className="mt-5 max-w-4xl font-display text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-6xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
          className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75"
        >
          {subtitle}
        </motion.p>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.45, ease }}
          className="mt-10 h-px w-40 origin-left bg-gradient-to-r from-gold-400 to-transparent"
        />
      </div>
    </section>
  );
}
