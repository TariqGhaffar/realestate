"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, CheckCircle } from "lucide-react";
import RevealSection from "@/components/RevealSection";

const contactInfo = [
  {
    icon: MapPin,
    title: "Office",
    lines: ["350 Fifth Avenue, Suite 4800", "New York, NY 10118"],
  },
  {
    icon: Phone,
    title: "Phone",
    lines: ["(212) 555-0100", "(310) 555-0188 (West Coast)"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["hello@tghrealty.com", "listings@tghrealty.com"],
  },
  {
    icon: Clock,
    title: "Hours",
    lines: ["Mon – Fri: 9am – 7pm", "Sat – Sun: 10am – 5pm"],
  },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

const INITIAL: FormState = { name: "", email: "", phone: "", interest: "", message: "" };

type Errors = Partial<Record<keyof FormState, string>>;

function validate(f: FormState): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Name is required";
  if (!f.email.trim()) e.email = "Email is required";
  else if (!/\S+@\S+\.\S+/.test(f.email)) e.email = "Enter a valid email";
  if (!f.message.trim()) e.message = "Message is required";
  return e;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const fieldClass = (key: keyof FormState) =>
    `w-full px-4 py-3.5 border rounded-xl text-sm font-medium text-[#0A0A0A] placeholder-[#9CA3AF] outline-none transition-colors ${
      errors[key]
        ? "border-red-400 focus:border-red-500 bg-red-50"
        : "border-[#E5E7EB] focus:border-[#1D4ED8] bg-white"
    }`;

  return (
    <>
      {/* Hero */}
      <section className="bg-[#0F2A6B] pt-36 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <RevealSection>
            <p className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-4">Get in Touch</p>
            <h1
              className="font-extrabold text-white leading-tight mb-4"
              style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
            >
              Let&rsquo;s Talk
            </h1>
            <p className="text-white/70 text-xl max-w-xl">
              Whether you&rsquo;re buying, selling, or just exploring — we&rsquo;re here to help. Reach out and one of our advisors will respond within 24 hours.
            </p>
          </RevealSection>
        </div>
      </section>

      <section className="py-20 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <RevealSection direction="left">
                <h2 className="font-extrabold text-2xl text-[#0A0A0A] mb-8">Contact Information</h2>
              </RevealSection>
              {contactInfo.map((item, i) => (
                <RevealSection key={item.title} delay={i * 0.08} direction="left">
                  <div className="flex items-start gap-5 bg-white p-5 rounded-2xl shadow-sm border border-[#E5E7EB]">
                    <div className="w-11 h-11 bg-[#EFF6FF] rounded-xl flex items-center justify-center shrink-0">
                      <item.icon size={20} className="text-[#1D4ED8]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-[#0A0A0A] mb-1">{item.title}</h3>
                      {item.lines.map((l) => (
                        <p key={l} className="text-[#6B7280] text-sm">{l}</p>
                      ))}
                    </div>
                  </div>
                </RevealSection>
              ))}
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <RevealSection direction="right">
                <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-[#E5E7EB]">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-10"
                    >
                      <CheckCircle size={56} className="text-green-500 mx-auto mb-5" />
                      <h3 className="font-extrabold text-2xl text-[#0A0A0A] mb-3">Message Sent!</h3>
                      <p className="text-[#6B7280] max-w-sm mx-auto">
                        Thank you for reaching out. A TGH Realty advisor will be in touch within 24 hours.
                      </p>
                      <button
                        onClick={() => { setSubmitted(false); setForm(INITIAL); }}
                        className="mt-8 text-[#1D4ED8] font-semibold hover:underline text-sm"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <>
                      <h2 className="font-extrabold text-2xl text-[#0A0A0A] mb-8">Send Us a Message</h2>
                      <form onSubmit={handleSubmit} noValidate className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-5">
                          <div>
                            <label className="block text-sm font-semibold text-[#0A0A0A] mb-2">
                              Full Name <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              value={form.name}
                              onChange={set("name")}
                              placeholder="Jane Smith"
                              className={fieldClass("name")}
                            />
                            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-[#0A0A0A] mb-2">
                              Email <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="email"
                              value={form.email}
                              onChange={set("email")}
                              placeholder="jane@example.com"
                              className={fieldClass("email")}
                            />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                          <div>
                            <label className="block text-sm font-semibold text-[#0A0A0A] mb-2">Phone</label>
                            <input
                              type="tel"
                              value={form.phone}
                              onChange={set("phone")}
                              placeholder="(212) 555-0000"
                              className={fieldClass("phone")}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-[#0A0A0A] mb-2">I&rsquo;m Interested In</label>
                            <select
                              value={form.interest}
                              onChange={set("interest")}
                              className={fieldClass("interest") + " cursor-pointer"}
                            >
                              <option value="">Select one…</option>
                              <option>Buying a Property</option>
                              <option>Selling a Property</option>
                              <option>Investment Advice</option>
                              <option>Rental</option>
                              <option>General Inquiry</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-[#0A0A0A] mb-2">
                            Message <span className="text-red-500">*</span>
                          </label>
                          <textarea
                            rows={5}
                            value={form.message}
                            onChange={set("message")}
                            placeholder="Tell us how we can help…"
                            className={fieldClass("message") + " resize-none"}
                          />
                          {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                        </div>

                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full bg-[#F97316] hover:bg-[#EA6E0B] text-white font-bold py-4 rounded-xl transition-colors text-base hover:shadow-lg"
                        >
                          Send Message
                        </motion.button>
                      </form>
                    </>
                  )}
                </div>
              </RevealSection>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
