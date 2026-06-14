"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Bed, Bath, Square } from "lucide-react";
import type { Property } from "@/lib/properties";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

const typeColors: Record<string, string> = {
  Apartment: "bg-blue-100 text-[#1D4ED8]",
  Villa: "bg-purple-100 text-purple-700",
  House: "bg-green-100 text-green-700",
  Commercial: "bg-amber-100 text-amber-700",
};

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 flex flex-col"
    >
      <Link href={`/properties/${property.id}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[4/3]">
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Type badge */}
          <span
            className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded-full ${
              typeColors[property.type] ?? "bg-gray-100 text-gray-600"
            }`}
          >
            {property.type}
          </span>

          {/* Price badge on hover */}
          <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
            <span className="text-white font-extrabold text-xl drop-shadow-lg">{property.priceLabel}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-bold text-lg text-[#0A0A0A] leading-tight group-hover:text-[#1D4ED8] transition-colors line-clamp-1">
              {property.title}
            </h3>
            <span className="text-[#F97316] font-extrabold text-lg whitespace-nowrap">{property.priceLabel}</span>
          </div>

          <div className="flex items-center gap-1.5 text-[#6B7280] text-sm">
            <MapPin size={14} className="shrink-0" />
            <span className="line-clamp-1">{property.location}</span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 pt-2 border-t border-[#E5E7EB]">
            {property.beds > 0 && (
              <div className="flex items-center gap-1.5 text-[#6B7280] text-sm">
                <Bed size={14} />
                <span>{property.beds} bd</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 text-[#6B7280] text-sm">
              <Bath size={14} />
              <span>{property.baths} ba</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#6B7280] text-sm">
              <Square size={14} />
              <span>{property.sqft.toLocaleString()} sqft</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
