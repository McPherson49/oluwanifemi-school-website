import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Logo from "./Logo";
import { fullAddress, nav, site } from "@/lib/site";

const socialLabels: Record<string, string> = { facebook: "Facebook", instagram: "Instagram", x: "X (Twitter)", youtube: "YouTube" };

export default function Footer() {
  const socials = Object.entries(site.socials).filter(([, url]) => url);
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/80">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed text-white/65">{site.description}</p>
        </div>

        <div>
          <h2 className="font-display text-lg text-white">Quick links</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="transition hover:text-gold-300">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <address className="not-italic">
          <h2 className="font-display text-lg text-white">Visit or contact us</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold-400" />
              <span>{fullAddress}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-gold-400" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-gold-300">{site.phone}</a>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-gold-400" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-gold-300">{site.email}</a>
            </li>
            <li className="flex gap-3">
              <Clock size={18} className="mt-0.5 shrink-0 text-gold-400" />
              <span>{site.officeHours}</span>
            </li>
          </ul>
        </address>

        <div>
          <h2 className="font-display text-lg text-white">Admissions</h2>
          <p className="mt-4 text-sm text-white/65">Admission into JSS1 – SSS2 is ongoing. Give your child a strong start.</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-3 text-sm">
              {socials.map(([k, url]) => (
                <li key={k}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-4 py-1.5 transition hover:border-gold-400 hover:text-gold-300">
                    {socialLabels[k] ?? k}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {site.name}, Ilupeju-Ekiti, Ekiti State. All rights reserved.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
