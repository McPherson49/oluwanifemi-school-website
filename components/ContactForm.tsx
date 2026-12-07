"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { site } from "@/lib/site";

/**
 * No server needed: the message opens in the visitor's WhatsApp or email app,
 * pre-filled and addressed to the school.
 */
export default function ContactForm() {
  const [form, setForm] = useState({ name: "", phone: "", subject: "Admission enquiry", message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const body = `Hello ${site.name},\n\nName: ${form.name}\nPhone: ${form.phone}\nSubject: ${form.subject}\n\n${form.message}`;

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
  };
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;

  const field =
    "w-full rounded-xl border border-navy-900/15 bg-white px-4 py-3.5 text-ink outline-none transition placeholder:text-muted/60 focus:border-navy-600 focus:ring-4 focus:ring-navy-600/10";

  return (
    <form onSubmit={sendWhatsApp} className="grid gap-5 rounded-3xl border border-navy-900/10 bg-white p-6 shadow-xl shadow-navy-900/5 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-navy-900">
          Full name
          <input required value={form.name} onChange={set("name")} className={field} placeholder="Parent / guardian name" autoComplete="name" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-navy-900">
          Phone number
          <input required type="tel" value={form.phone} onChange={set("phone")} className={field} placeholder="080..." autoComplete="tel" />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-navy-900">
        Subject
        <select value={form.subject} onChange={set("subject")} className={field}>
          <option>Admission enquiry</option>
          <option>School visit</option>
          <option>School fees</option>
          <option>General enquiry</option>
        </select>
      </label>
      <label className="grid gap-2 text-sm font-semibold text-navy-900">
        Message
        <textarea required rows={5} value={form.message} onChange={set("message")} className={field} placeholder="How can we help you?" />
      </label>
      <div className="flex flex-wrap gap-3">
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-7 py-4 font-bold text-white shadow-lg shadow-navy-900/20"
        >
          <MessageCircle size={18} /> Send via WhatsApp
        </motion.button>
        <motion.a
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          href={mailto}
          className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 px-7 py-4 font-semibold text-navy-900"
        >
          <Mail size={18} /> Send by email
        </motion.a>
      </div>
      <p className="flex items-center gap-2 text-xs text-muted">
        <Send size={12} /> Your message opens in WhatsApp or your email app, ready to send to the school.
      </p>
    </form>
  );
}
