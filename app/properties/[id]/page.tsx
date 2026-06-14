"use client";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { use, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin, Bed, Bath, Square, Calendar, Phone, Mail, ChevronLeft, ChevronRight, Check,
} from "lucide-react";
import { getPropertyById, getSimilarProperties } from "@/lib/properties";
import PropertyCard from "@/components/PropertyCard";
import RevealSection from "@/components/RevealSection";

interface Params { id: string }

export default function PropertyDetailPage({ params }: { params: Promise<Params> }) {
  const { id } = use(params);
  const property = getPropertyById(id);

  if (!property) notFound();

  const similar = getSimilarProperties(id, 3);
  const [activeImg, setActiveImg] = useState(0);

  const prev = () => setActiveImg((i) => (i - 1 + property.images.length) % property.images.length);
  const next = () => setActiveImg((i) => (i + 1) % property.images.length);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-[#F8F9FB] pt-28 pb-6 border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6 flex items-center gap-2 text-sm text-[#6B7280]">
          <Link href="/" className="hover:text-[#1D4ED8] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/properties" className="hover:text-[#1D4ED8] transition-colors">Properties</Link>
          <span>/</span>
          <span className="text-[#0A0A0A] font-medium line-clamp-1">{property.title}</span>
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Left col: gallery + details */}
            <div className="lg:col-span-2 space-y-10">
              {/* Gallery */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="relative aspect-[16/10] rounded-3xl overflow-hidden">
                  <Image
                    src={property.images[activeImg]}
                    alt={property.title}
                    fill
                    priority
                    className="object-cover"
                  />
                  {property.images.length > 1 && (
                    <>
                      <button
                        onClick={prev}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                        aria-label="Previous image"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        onClick={next}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
                        aria-label="Next image"
                      >
                        <ChevronRight size={20} />
                      </button>
                    </>
                  )}
                  {/* Dots */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {property.images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        aria-label={`Image ${i + 1}`}
                        className={`rounded-full transition-all ${i === activeImg ? "w-6 h-2 bg-white" : "w-2 h-2 bg-white/60"}`}
                      />
                    ))}
                  </div>
                </div>
                {/* Thumbnails */}
                <div className="flex gap-3 mt-4">
                  {property.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImg(i)}
                      className={`relative w-20 h-14 rounded-xl overflow-hidden flex-shrink-0 ring-2 transition-all ${
                        i === activeImg ? "ring-[#1D4ED8]" : "ring-transparent hover:ring-[#9CA3AF]"
                      }`}
                    >
                      <Image src={img} alt={`Thumbnail ${i + 1}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Title + Price */}
              <RevealSection>
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div>
                    <span className="inline-block bg-[#EFF6FF] text-[#1D4ED8] text-xs font-semibold px-3 py-1.5 rounded-full mb-3">
                      {property.type}
                    </span>
                    <h1 className="font-extrabold text-[#0A0A0A] text-3xl md:text-4xl leading-tight mb-2">
                      {property.title}
                    </h1>
                    <div className="flex items-center gap-2 text-[#6B7280] text-sm">
                      <MapPin size={15} className="text-[#F97316]" />
                      {property.location}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-extrabold text-[#F97316]">{property.priceLabel}</div>
                    <div className="text-sm text-[#6B7280] mt-1">Est. {Math.round(property.price / property.sqft).toLocaleString()} / sqft</div>
                  </div>
                </div>
              </RevealSection>

              {/* Specs Row */}
              <RevealSection>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    property.beds > 0 && { icon: Bed, label: "Bedrooms", value: property.beds },
                    { icon: Bath, label: "Bathrooms", value: property.baths },
                    { icon: Square, label: "Square Feet", value: property.sqft.toLocaleString() },
                    { icon: Calendar, label: "Year Built", value: property.yearBuilt },
                  ].filter(Boolean).map((spec) => {
                    if (!spec) return null;
                    const S = spec as { icon: React.ElementType; label: string; value: string | number };
                    return (
                      <div
                        key={S.label}
                        className="bg-[#F8F9FB] rounded-2xl p-5 flex flex-col gap-2"
                      >
                        <S.icon size={20} className="text-[#1D4ED8]" />
                        <span className="text-xl font-extrabold text-[#0A0A0A]">{S.value}</span>
                        <span className="text-xs text-[#6B7280] font-medium">{S.label}</span>
                      </div>
                    );
                  })}
                </div>
              </RevealSection>

              {/* Description */}
              <RevealSection>
                <h2 className="font-extrabold text-2xl text-[#0A0A0A] mb-4">About This Property</h2>
                <p className="text-[#6B7280] text-base leading-relaxed">{property.description}</p>
              </RevealSection>

              {/* Amenities */}
              <RevealSection>
                <h2 className="font-extrabold text-2xl text-[#0A0A0A] mb-6">Amenities</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.amenities.map((a) => (
                    <div key={a} className="flex items-center gap-3 text-sm text-[#0A0A0A] font-medium">
                      <div className="w-6 h-6 rounded-full bg-[#EFF6FF] flex items-center justify-center shrink-0">
                        <Check size={13} className="text-[#1D4ED8]" />
                      </div>
                      {a}
                    </div>
                  ))}
                </div>
              </RevealSection>

              {/* Map Placeholder */}
              <RevealSection>
                <h2 className="font-extrabold text-2xl text-[#0A0A0A] mb-4">Location</h2>
                <div className="rounded-3xl overflow-hidden border border-[#E5E7EB] h-64 bg-[#F8F9FB] flex items-center justify-center relative">
                  <div className="text-center text-[#6B7280]">
                    <MapPin size={32} className="mx-auto mb-2 text-[#1D4ED8]" />
                    <p className="font-semibold">{property.location}</p>
                    <p className="text-sm">Lat {property.lat.toFixed(4)}, Lng {property.lng.toFixed(4)}</p>
                  </div>
                </div>
              </RevealSection>
            </div>

            {/* Right col: agent card */}
            <div className="space-y-6">
              <RevealSection direction="right" className="sticky top-28">
                <div className="bg-white rounded-3xl border border-[#E5E7EB] p-6 shadow-sm">
                  <h3 className="font-extrabold text-lg text-[#0A0A0A] mb-5">Contact Agent</h3>
                  <div className="flex items-center gap-4 mb-6 pb-6 border-b border-[#E5E7EB]">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#1D4ED8]/20">
                      <Image src={property.agent.avatar} alt={property.agent.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-bold text-[#0A0A0A]">{property.agent.name}</p>
                      <p className="text-sm text-[#6B7280]">Luxury Property Specialist</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <a
                      href={`tel:${property.agent.phone}`}
                      className="flex items-center gap-3 text-sm text-[#0A0A0A] hover:text-[#1D4ED8] transition-colors font-medium"
                    >
                      <Phone size={15} className="text-[#1D4ED8]" /> {property.agent.phone}
                    </a>
                    <a
                      href={`mailto:${property.agent.email}`}
                      className="flex items-center gap-3 text-sm text-[#0A0A0A] hover:text-[#1D4ED8] transition-colors font-medium"
                    >
                      <Mail size={15} className="text-[#1D4ED8]" /> {property.agent.email}
                    </a>
                  </div>

                  <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full px-4 py-3 border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:border-[#1D4ED8]"
                    />
                    <input
                      type="email"
                      placeholder="Your email"
                      className="w-full px-4 py-3 border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:border-[#1D4ED8]"
                    />
                    <textarea
                      rows={3}
                      placeholder={`I'm interested in ${property.title}…`}
                      className="w-full px-4 py-3 border border-[#E5E7EB] rounded-xl text-sm focus:outline-none focus:border-[#1D4ED8] resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full bg-[#F97316] hover:bg-[#EA6E0B] text-white font-semibold py-3.5 rounded-xl transition-all hover:shadow-lg"
                    >
                      Request Info
                    </button>
                  </form>
                </div>
              </RevealSection>
            </div>
          </div>

          {/* Similar Properties */}
          {similar.length > 0 && (
            <section className="mt-20 pt-12 border-t border-[#E5E7EB]">
              <RevealSection className="mb-10">
                <h2 className="font-extrabold text-3xl text-[#0A0A0A]">Similar Properties</h2>
              </RevealSection>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {similar.map((p, i) => (
                  <PropertyCard key={p.id} property={p} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>
      </section>
    </>
  );
}
