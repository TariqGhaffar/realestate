"use client";

import Link from "next/link";
import { Home, Mail, Phone, MapPin, Globe, Share2, MessageSquareShare, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-[#1D4ED8] rounded-lg flex items-center justify-center">
                <Home size={18} className="text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-tight">
                TGH<span className="text-[#F97316]">Realty</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Exceptional properties, extraordinary service. We redefine luxury real estate for discerning buyers and sellers.
            </p>
            <div className="flex gap-3">
              {[Globe, Share2, ExternalLink, MessageSquareShare].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#1D4ED8] hover:border-[#1D4ED8] transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-5">Company</h4>
            <ul className="space-y-3">
              {["Home", "Properties", "About Us", "Contact", "Blog", "Careers"].map((l) => (
                <li key={l}>
                  <Link href="#" className="text-white/70 hover:text-white transition-colors text-sm">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-5">Properties</h4>
            <ul className="space-y-3">
              {["Apartments", "Villas", "Houses", "Commercial", "New Developments", "Luxury Homes"].map((l) => (
                <li key={l}>
                  <Link href="/properties" className="text-white/70 hover:text-white transition-colors text-sm">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-5">Contact</h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#F97316]" />
                350 Fifth Avenue, Suite 4800<br />New York, NY 10118
              </li>
              <li className="flex items-center gap-3 text-white/70 text-sm">
                <Phone size={16} className="shrink-0 text-[#F97316]" />
                (212) 555-0100
              </li>
              <li className="flex items-center gap-3 text-white/70 text-sm">
                <Mail size={16} className="shrink-0 text-[#F97316]" />
                hello@tghrealty.com
              </li>
            </ul>

            {/* Newsletter */}
            <div>
              <p className="text-sm font-semibold mb-3">Subscribe for listings</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-[#1D4ED8]"
                />
                <button
                  type="submit"
                  className="bg-[#F97316] hover:bg-[#EA6E0B] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  Go
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © 2025 TGH Realty. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
              <Link key={l} href="#" className="text-white/40 hover:text-white/70 text-xs transition-colors">
                {l}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
