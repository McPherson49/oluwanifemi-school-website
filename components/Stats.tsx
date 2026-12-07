"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { stats } from "@/lib/site";
import { Stagger, StaggerItem } from "./Reveal";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to, reduce]);

  return (
    <span ref={ref} aria-label={`${to}${suffix}`}>
      {reduce ? to : n}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10 lg:grid-cols-4">
      {stats.map((s) => (
        <StaggerItem key={s.label} className="bg-navy-900 p-7 sm:p-9">
          <p className="font-display text-5xl font-semibold text-gold-400 sm:text-6xl">
            <Counter to={s.value} suffix={s.suffix} />
          </p>
          <p className="mt-3 font-semibold text-white">{s.label}</p>
          <p className="mt-1 text-sm text-white/60">{s.detail}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
