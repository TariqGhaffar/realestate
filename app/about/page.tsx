import Image from "next/image";
import Link from "next/link";
import { Award, Users, Building2, MapPin, ArrowRight, Star } from "lucide-react";
import RevealSection from "@/components/RevealSection";

const team = [
  {
    name: "Sophia Hartwell",
    role: "Founder & Principal Broker",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    bio: "17 years shaping the luxury real estate landscape across New York and the Hamptons.",
  },
  {
    name: "Marcus Rivera",
    role: "Senior Luxury Advisor",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    bio: "West Coast specialist with a deep network across LA, Malibu, and San Francisco.",
  },
  {
    name: "Aisha Johnson",
    role: "Investment & Commercial Lead",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    bio: "Former investment banker turned real estate advisor, focused on high-yield portfolios.",
  },
  {
    name: "Ryan Mitchell",
    role: "Client Relations Director",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    bio: "Dedicated to delivering a seamless, white-glove experience from first call to final signature.",
  },
];

const values = [
  { icon: Award, title: "Excellence First", desc: "We don't settle for good when great is possible — in every transaction, every interaction." },
  { icon: Users, title: "Client-Centered", desc: "Your goals define our strategy. We listen, adapt, and fight for your best outcome." },
  { icon: Building2, title: "Market Mastery", desc: "Deep data, local expertise, and a global network give our clients an unfair advantage." },
  { icon: MapPin, title: "Community Roots", desc: "We invest in the neighborhoods we serve, building lasting relationships beyond the sale." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#0F2A6B] pt-36 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=60"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          <RevealSection>
            <p className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-4">Our Story</p>
            <h1
              className="font-extrabold text-white leading-tight mb-6"
              style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
            >
              Redefining What
              <br />
              Real Estate Means
            </h1>
            <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
              Founded in 2008, TGH Realty was built on the belief that buying or selling a home should be the best experience of your life — not a transaction, but a transformation.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <RevealSection direction="left" className="relative h-[480px]">
              <div className="absolute top-0 right-0 w-[58%] h-[70%] rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                  alt="Modern home interior"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 left-0 w-[55%] h-[55%] rounded-3xl overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80"
                  alt="Luxury exterior"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-6 right-6 bg-[#1D4ED8] text-white rounded-2xl p-5 z-10 shadow-xl">
                <p className="font-extrabold text-3xl">17+</p>
                <p className="text-white/80 text-sm">Years of Excellence</p>
              </div>
            </RevealSection>

            <RevealSection direction="right">
              <p className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-4">Our Mission</p>
              <h2
                className="font-extrabold text-[#0A0A0A] leading-tight mb-6"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                Building Futures,
                <br />
                Not Just Portfolios
              </h2>
              <p className="text-[#6B7280] text-lg leading-relaxed mb-6">
                We believe every home has a story — and every client deserves an advisor who understands both. Our team brings intellect, empathy, and relentless dedication to every engagement.
              </p>
              <p className="text-[#6B7280] text-lg leading-relaxed mb-10">
                Whether you&rsquo;re purchasing your first home, selling a generational estate, or assembling an investment portfolio, TGH Realty is the partner you deserve.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#1D4ED8] hover:bg-[#0F2A6B] text-white font-semibold px-7 py-4 rounded-full transition-all hover:shadow-xl"
              >
                Work With Us <ArrowRight size={18} />
              </Link>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-6">
          <RevealSection className="text-center mb-14">
            <p className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3">What Drives Us</p>
            <h2
              className="font-extrabold text-[#0A0A0A]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
            >
              Our Core Values
            </h2>
          </RevealSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <RevealSection key={v.title} delay={i * 0.08}>
                <div className="bg-white rounded-2xl p-7 h-full group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 bg-[#EFF6FF] rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#1D4ED8] transition-colors">
                    <v.icon size={24} className="text-[#1D4ED8] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-[#0A0A0A] text-lg mb-3">{v.title}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{v.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <RevealSection className="text-center mb-14">
            <p className="text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3">The Experts</p>
            <h2
              className="font-extrabold text-[#0A0A0A]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
            >
              Meet Our Team
            </h2>
          </RevealSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <RevealSection key={member.name} delay={i * 0.08}>
                <div className="group text-center">
                  <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden mb-5">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2A6B]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-bold text-[#0A0A0A] text-lg">{member.name}</h3>
                  <p className="text-[#F97316] text-sm font-semibold mb-2">{member.role}</p>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{member.bio}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-16 bg-[#0F2A6B]">
        <div className="max-w-7xl mx-auto px-6">
          <RevealSection className="text-center mb-10">
            <p className="text-white/60 text-sm font-semibold uppercase tracking-widest">Recognition</p>
          </RevealSection>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              "Forbes Best Real Estate Firms 2024",
              "WSJ Top 1% Nationwide",
              "Luxury Portfolio International",
              "5-Star Zillow Premier Agent",
            ].map((award, i) => (
              <RevealSection key={award} delay={i * 0.1} className="flex items-center gap-3 bg-white/10 rounded-full px-6 py-3">
                <Star size={16} fill="#F97316" className="text-[#F97316]" />
                <span className="text-white font-semibold text-sm">{award}</span>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
