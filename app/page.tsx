"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, MapPin, ChevronRight, Award, Users, Building2, TrendingUp, ArrowRight, Star } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import PropertyCard from "@/components/PropertyCard";
import RevealSection from "@/components/RevealSection";
import TestimonialSlider from "@/components/TestimonialSlider";
import MagneticButton from "@/components/MagneticButton";
import { getFeaturedProperties } from "@/lib/properties";

const featuredProperties = getFeaturedProperties();

const stats = [
  { label: "Properties Sold", end: 1200, suffix: "+", icon: Building2 },
  { label: "Happy Clients", end: 3800, suffix: "+", icon: Users },
  { label: "Cities Covered", end: 48, suffix: "", icon: MapPin },
  { label: "Years of Excellence", end: 17, suffix: "", icon: Award },
];

const services = [
  {
    icon: Building2,
    title: "Property Sales",
    description: "From listing to closing, we handle every detail of your property sale with precision and care.",
  },
  {
    icon: Search,
    title: "Buyer Representation",
    description: "We work exclusively in your interest to find the property that matches your vision and exceeds your expectations.",
  },
  {
    icon: TrendingUp,
    title: "Investment Advisory",
    description: "Data-driven insights and market expertise to help you build a high-performing real estate portfolio.",
  },
  {
    icon: Award,
    title: "Luxury Concierge",
    description: "White-glove service from property search through closing and beyond, including staging and relocation support.",
  },
];

const categories = [
  {
    label: "Apartments",
    count: 340,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    type: "Apartment",
  },
  {
    label: "Villas",
    count: 120,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    type: "Villa",
  },
  {
    label: "Houses",
    count: 480,
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80",
    type: "House",
  },
  {
    label: "Commercial",
    count: 95,
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    type: "Commercial",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=85"
            alt="Luxury home exterior"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0F2A6B]/85 via-[#1D4ED8]/55 to-black/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
            <span className="text-white text-sm font-medium">Now featuring 1,200+ premium listings</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-white font-extrabold leading-[0.95] tracking-tight mb-6"
            style={{ fontSize: "clamp(2.8rem, 9vw, 7.5rem)" }}
          >
            Find Your
            <br />
            <span className="text-[#F97316]">Perfect</span> Home
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-12"
          >
            From iconic city penthouses to serene oceanfront estates — we connect extraordinary people with extraordinary places.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white rounded-2xl p-2 shadow-2xl">
              <div className="flex flex-col md:flex-row gap-2">
                <div className="flex items-center gap-3 flex-1 px-4 py-3 border border-[#E5E7EB] rounded-xl">
                  <MapPin size={18} className="text-[#1D4ED8] shrink-0" />
                  <input
                    type="text"
                    placeholder="City, neighborhood, or address"
                    className="flex-1 text-[#0A0A0A] placeholder-[#9CA3AF] text-sm font-medium outline-none bg-transparent"
                  />
                </div>
                <select className="flex-1 px-4 py-3 border border-[#E5E7EB] rounded-xl text-sm font-medium text-[#0A0A0A] outline-none bg-white cursor-pointer">
                  <option value="">Property Type</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>House</option>
                  <option>Commercial</option>
                </select>
                <select className="flex-1 px-4 py-3 border border-[#E5E7EB] rounded-xl text-sm font-medium text-[#0A0A0A] outline-none bg-white cursor-pointer">
                  <option value="">Price Range</option>
                  <option>Under $1M</option>
                  <option>$1M – $3M</option>
                  <option>$3M – $6M</option>
                  <option>$6M+</option>
                </select>
                <Link
                  href="/properties"
                  className="flex items-center justify-center gap-2 bg-[#F97316] hover:bg-[#EA6E0B] text-white font-semibold px-7 py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <Search size={18} />
                  Search
                </Link>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap justify-center gap-8 mt-12"
          >
            {["1,200+ Listings", "48 Cities", "17 Years Trust"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-white/70 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                {item}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/50 text-xs font-medium tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border-2 border-white/30 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-white/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="bg-[#0F2A6B] py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <RevealSection key={stat.label} delay={i * 0.1} className="text-center">
                <stat.icon size={28} className="text-[#F97316] mx-auto mb-3" />
                <div className="text-4xl md:text-5xl font-extrabold text-white mb-1">
                  <AnimatedCounter end={stat.end} suffix={stat.suffix} />
                </div>
                <p className="text-white/60 text-sm font-medium">{stat.label}</p>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="py-24 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-6">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
            <div>
              <p className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3">Handpicked For You</p>
              <h2
                className="font-extrabold text-[#0A0A0A] leading-tight"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
              >
                Featured
                <br />
                Properties
              </h2>
            </div>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 text-[#1D4ED8] font-semibold hover:gap-4 transition-all"
            >
              View all listings <ArrowRight size={18} />
            </Link>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <RevealSection>
                <p className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-4">Why TGH Realty</p>
                <h2
                  className="font-extrabold text-[#0A0A0A] leading-tight mb-6"
                  style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
                >
                  A Different Kind of
                  <br />
                  <span className="text-[#1D4ED8]">Real Estate Firm</span>
                </h2>
                <p className="text-[#6B7280] text-lg leading-relaxed mb-10">
                  We built TGH Realty around one principle: your outcome comes first. Every decision we make is designed to exceed your expectations — not just meet them.
                </p>
              </RevealSection>

              <div className="grid sm:grid-cols-2 gap-6">
                {services.map((s, i) => (
                  <RevealSection key={s.title} delay={i * 0.1}>
                    <div className="group p-5 rounded-2xl border border-[#E5E7EB] hover:border-[#1D4ED8] hover:shadow-lg transition-all duration-300">
                      <div className="w-11 h-11 bg-[#EFF6FF] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#1D4ED8] transition-colors">
                        <s.icon size={22} className="text-[#1D4ED8] group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="font-bold text-[#0A0A0A] mb-2">{s.title}</h3>
                      <p className="text-[#6B7280] text-sm leading-relaxed">{s.description}</p>
                    </div>
                  </RevealSection>
                ))}
              </div>
            </div>

            <RevealSection direction="right" className="relative h-[540px] hidden lg:block">
              <div className="absolute top-0 left-0 w-[62%] h-[66%] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                  alt="Modern interior"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[55%] h-[55%] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80"
                  alt="Luxury villa"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute top-[38%] right-[26%] bg-white rounded-2xl shadow-2xl p-5 z-10">
                <div className="flex items-center gap-1 mb-1">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} size={14} fill="#F97316" className="text-[#F97316]" />
                  ))}
                </div>
                <p className="font-bold text-[#0A0A0A] text-sm">4.9 / 5 Rating</p>
                <p className="text-[#6B7280] text-xs">from 2,400+ reviews</p>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* BROWSE BY CATEGORY */}
      <section className="py-24 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-6">
          <RevealSection className="text-center mb-14">
            <p className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3">Browse by Category</p>
            <h2
              className="font-extrabold text-[#0A0A0A]"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
            >
              Find What Fits You
            </h2>
          </RevealSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((cat, i) => (
              <RevealSection key={cat.label} delay={i * 0.08}>
                <Link
                  href={`/properties?type=${cat.type}`}
                  className="group relative rounded-2xl overflow-hidden aspect-[3/4] block"
                >
                  <Image
                    src={cat.image}
                    alt={cat.label}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-white font-extrabold text-xl mb-0.5">{cat.label}</h3>
                    <p className="text-white/70 text-sm">{cat.count} listings</p>
                  </div>
                  <div className="absolute top-4 right-4">
                    <ChevronRight size={20} className="text-white opacity-0 group-hover:opacity-100 transition-all duration-300" />
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <RevealSection className="text-center mb-14">
            <p className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3">Client Stories</p>
            <h2
              className="font-extrabold text-[#0A0A0A]"
              style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
            >
              Heard From Our Clients
            </h2>
          </RevealSection>
          <TestimonialSlider />
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24 bg-[#1D4ED8] relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute -bottom-32 -left-16 w-96 h-96 rounded-full bg-white/5 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <RevealSection>
            <p className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-4">Ready to Begin?</p>
            <h2
              className="font-extrabold text-white leading-tight mb-6"
              style={{ fontSize: "clamp(2rem, 6vw, 4.5rem)" }}
            >
              Your Dream Property
              <br />
              Is One Call Away
            </h2>
            <p className="text-white/70 text-xl mb-10 max-w-xl mx-auto">
              Our team of experts is ready to guide you every step of the way. Let&rsquo;s find your perfect home.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <MagneticButton
                as="a"
                href="/properties"
                className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#EA6E0B] text-white font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 hover:shadow-2xl"
              >
                Browse Properties <ArrowRight size={20} />
              </MagneticButton>
              <MagneticButton
                as="a"
                href="/contact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300"
              >
                Talk to an Agent
              </MagneticButton>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}
