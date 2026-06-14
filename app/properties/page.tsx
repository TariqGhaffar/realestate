"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, ChevronDown, Search } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import RevealSection from "@/components/RevealSection";
import { properties, PropertyType } from "@/lib/properties";

const TYPES: PropertyType[] = ["Apartment", "Villa", "House", "Commercial"];

const PRICE_RANGES = [
  { label: "Any Price", min: 0, max: Infinity },
  { label: "Under $1M", min: 0, max: 1_000_000 },
  { label: "$1M – $3M", min: 1_000_000, max: 3_000_000 },
  { label: "$3M – $6M", min: 3_000_000, max: 6_000_000 },
  { label: "$6M+", min: 6_000_000, max: Infinity },
];

const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

export default function PropertiesPage() {
  const [selectedTypes, setSelectedTypes] = useState<Set<PropertyType>>(new Set());
  const [priceRange, setPriceRange] = useState(0);
  const [minBeds, setMinBeds] = useState(0);
  const [sort, setSort] = useState("newest");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const PER_PAGE = 6;

  const toggleType = (t: PropertyType) => {
    setSelectedTypes((prev) => {
      const next = new Set(prev);
      next.has(t) ? next.delete(t) : next.add(t);
      return next;
    });
    setPage(1);
  };

  const filtered = useMemo(() => {
    const range = PRICE_RANGES[priceRange];
    let result = properties.filter((p) => {
      if (selectedTypes.size > 0 && !selectedTypes.has(p.type)) return false;
      if (p.price < range.min || p.price > range.max) return false;
      if (minBeds > 0 && p.beds < minBeds) return false;
      if (query && !`${p.title} ${p.location} ${p.city}`.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });

    if (sort === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") result = [...result].sort((a, b) => b.price - a.price);

    return result;
  }, [selectedTypes, priceRange, minBeds, sort, query]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const FilterPanel = () => (
    <aside className="space-y-8">
      <div>
        <h3 className="font-bold text-[#0A0A0A] mb-4">Property Type</h3>
        <div className="space-y-2">
          {TYPES.map((t) => (
            <label key={t} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedTypes.has(t)}
                onChange={() => toggleType(t)}
                className="w-4 h-4 rounded border-gray-300 text-[#1D4ED8] accent-[#1D4ED8]"
              />
              <span className="text-sm text-[#6B7280] group-hover:text-[#0A0A0A] transition-colors font-medium">
                {t}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-bold text-[#0A0A0A] mb-4">Price Range</h3>
        <div className="space-y-2">
          {PRICE_RANGES.map((r, i) => (
            <label key={r.label} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="radio"
                name="price"
                checked={priceRange === i}
                onChange={() => { setPriceRange(i); setPage(1); }}
                className="w-4 h-4 accent-[#1D4ED8]"
              />
              <span className="text-sm text-[#6B7280] group-hover:text-[#0A0A0A] transition-colors font-medium">
                {r.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-bold text-[#0A0A0A] mb-4">Min. Bedrooms</h3>
        <div className="flex gap-2">
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              onClick={() => { setMinBeds(n); setPage(1); }}
              className={`w-9 h-9 rounded-lg text-sm font-semibold transition-all ${
                minBeds === n
                  ? "bg-[#1D4ED8] text-white"
                  : "bg-[#F8F9FB] text-[#6B7280] hover:bg-[#E5E7EB]"
              }`}
            >
              {n === 0 ? "Any" : n + "+"}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          setSelectedTypes(new Set());
          setPriceRange(0);
          setMinBeds(0);
          setQuery("");
          setPage(1);
        }}
        className="text-sm text-[#F97316] font-semibold hover:underline"
      >
        Clear all filters
      </button>
    </aside>
  );

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#0F2A6B] pt-36 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <RevealSection>
            <p className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3">Browse All</p>
            <h1
              className="font-extrabold text-white leading-tight"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
            >
              Property Listings
            </h1>
          </RevealSection>
        </div>
      </section>

      <section className="py-12 bg-[#F8F9FB] min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                  placeholder="Search properties..."
                  className="pl-9 pr-4 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-sm outline-none focus:border-[#1D4ED8] w-64"
                />
              </div>
              <span className="text-[#6B7280] text-sm">
                <strong className="text-[#0A0A0A]">{filtered.length}</strong> results
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen((v) => !v)}
                className="flex items-center gap-2 lg:hidden bg-white border border-[#E5E7EB] rounded-xl px-4 py-2.5 text-sm font-medium"
              >
                <SlidersHorizontal size={16} /> Filters
              </button>
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="appearance-none bg-white border border-[#E5E7EB] rounded-xl px-4 py-2.5 pr-9 text-sm font-medium text-[#0A0A0A] outline-none cursor-pointer focus:border-[#1D4ED8]"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7280] pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Mobile filters */}
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white rounded-2xl p-6 mb-6 shadow-sm border border-[#E5E7EB]"
            >
              <FilterPanel />
            </motion.div>
          )}

          <div className="flex gap-8">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block w-64 shrink-0">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#E5E7EB] sticky top-28">
                <h2 className="font-extrabold text-lg text-[#0A0A0A] mb-6">Filters</h2>
                <FilterPanel />
              </div>
            </div>

            {/* Grid */}
            <div className="flex-1 min-w-0">
              {paginated.length === 0 ? (
                <div className="text-center py-20 text-[#6B7280]">
                  <p className="text-xl font-semibold mb-2">No properties found</p>
                  <p className="text-sm">Try adjusting your filters.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {paginated.map((p, i) => (
                    <PropertyCard key={p.id} property={p} index={i} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i + 1)}
                      className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all ${
                        page === i + 1
                          ? "bg-[#1D4ED8] text-white shadow-md"
                          : "bg-white border border-[#E5E7EB] text-[#6B7280] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
