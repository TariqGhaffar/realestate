"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Alexandra Chen",
    role: "CEO, TechVentures Inc.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    quote:
      "TGH Realty found us a penthouse that exceeded every item on our wish list — then negotiated a price we couldn't believe. They don't just list properties; they curate life experiences.",
    rating: 5,
  },
  {
    id: 2,
    name: "James & Maria Whitfield",
    role: "Homeowners, Beverly Hills",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&q=80",
    quote:
      "From first call to closing day, every interaction was seamless. Sophia understood exactly what we wanted before we could fully articulate it ourselves. Truly extraordinary service.",
    rating: 5,
  },
  {
    id: 3,
    name: "David Okafor",
    role: "Investment Director",
    avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&q=80",
    quote:
      "I've worked with real estate firms across three continents. TGH Realty's market intelligence and professionalism are simply in a different league. My go-to for every acquisition.",
    rating: 5,
  },
  {
    id: 4,
    name: "Sarah Thornton",
    role: "Interior Designer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    quote:
      "The SoHo loft they found me has become my signature workspace and creative home. They saw the potential in the space before I did. I can't recommend them enough.",
    rating: 5,
  },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const go = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <div className="relative max-w-3xl mx-auto">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={t.id}
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center px-4"
        >
          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: t.rating }).map((_, i) => (
              <Star key={i} size={20} fill="#F97316" className="text-[#F97316]" />
            ))}
          </div>

          <blockquote className="text-[#0A0A0A] text-xl md:text-2xl font-medium leading-relaxed mb-8">
            &ldquo;{t.quote}&rdquo;
          </blockquote>

          <div className="flex flex-col items-center gap-3">
            <div className="relative w-14 h-14 rounded-full overflow-hidden ring-4 ring-[#1D4ED8]/20">
              <Image src={t.avatar} alt={t.name} fill className="object-cover" />
            </div>
            <div>
              <p className="font-bold text-[#0A0A0A]">{t.name}</p>
              <p className="text-[#6B7280] text-sm">{t.role}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 mt-10">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full border-2 border-[#E5E7EB] flex items-center justify-center hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`transition-all duration-300 rounded-full ${
                i === current ? "w-8 h-2.5 bg-[#1D4ED8]" : "w-2.5 h-2.5 bg-[#E5E7EB] hover:bg-[#9CA3AF]"
              }`}
            />
          ))}
        </div>
        <button
          onClick={next}
          className="w-10 h-10 rounded-full border-2 border-[#E5E7EB] flex items-center justify-center hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
          aria-label="Next testimonial"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
