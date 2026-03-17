/* ============================================================
   SpecialsSection — Ember & Velvet Design
   Weekly specials & limited-time offers showcase
   Features: Countdown timer, urgency messaging, card grid
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { Clock, Zap, TrendingUp } from "lucide-react";

type Special = {
  id: string;
  title: string;
  description: string;
  originalPrice: string;
  specialPrice: string;
  discount: string;
  validUntil: string;
  daysLeft: number;
  icon: "clock" | "zap" | "trending";
  highlight?: boolean;
};

const specials: Special[] = [
  {
    id: "1",
    title: "Picanha Paradise",
    description: "Unlimited premium Picanha cuts with our signature chimichurri and grilled pineapple.",
    originalPrice: "KES 3,500",
    specialPrice: "KES 2,499",
    discount: "29% OFF",
    validUntil: "Every Thursday",
    daysLeft: 2,
    icon: "zap",
    highlight: true,
  },
  {
    id: "2",
    title: "Seafood Extravaganza",
    description: "All-you-can-eat grilled prawns, fish, and calamari with seasonal vegetables.",
    originalPrice: "KES 4,200",
    specialPrice: "KES 2,899",
    discount: "31% OFF",
    validUntil: "Fridays & Saturdays",
    daysLeft: 3,
    icon: "trending",
  },
  {
    id: "3",
    title: "Wine & Dine Combo",
    description: "Rodízio experience + premium wine pairing from our curated Brazilian selection.",
    originalPrice: "KES 5,800",
    specialPrice: "KES 3,999",
    discount: "31% OFF",
    validUntil: "Weekends Only",
    daysLeft: 5,
    icon: "clock",
  },
  {
    id: "4",
    title: "Sunset Happy Hour",
    description: "Signature cocktails & appetizer platters at 50% off. 5 PM – 7 PM daily.",
    originalPrice: "KES 1,800",
    specialPrice: "KES 900",
    discount: "50% OFF",
    validUntil: "Daily 5–7 PM",
    daysLeft: 0,
    icon: "zap",
  },
];

const SpecialCard = ({ special }: { special: Special }) => {
  const IconComponent = special.icon === "zap" ? Zap : special.icon === "trending" ? TrendingUp : Clock;

  return (
    <div
      className={`relative overflow-hidden rounded-lg transition-all duration-500 hover:scale-105 ${
        special.highlight
          ? "card-dark border-2 border-[oklch(0.72_0.12_75)] shadow-2xl"
          : "card-dark"
      }`}
    >
      {/* Background gradient overlay */}
      <div
        className="absolute inset-0 opacity-0 hover:opacity-10 transition-opacity duration-500"
        style={{
          background: "linear-gradient(135deg, oklch(0.72 0.12 75 / 0.2), oklch(0.42 0.18 28 / 0.2))",
        }}
      />

      {/* Discount badge */}
      <div className="absolute top-4 right-4 z-10">
        <div
          className="px-3 py-1.5 rounded-full text-sm font-bold text-[oklch(0.10_0.015_45)]"
          style={{ background: "oklch(0.72 0.12 75)" }}
        >
          {special.discount}
        </div>
      </div>

      {/* Highlight badge */}
      {special.highlight && (
        <div className="absolute top-4 left-4 z-10">
          <div
            className="px-3 py-1.5 rounded-full text-xs font-bold text-[oklch(0.72_0.12_75)] flex items-center gap-1.5"
            style={{ background: "oklch(0.72 0.12 75 / 0.15)", border: "1px solid oklch(0.72 0.12 75)" }}
          >
            <Zap size={14} />
            FEATURED
          </div>
        </div>
      )}

      {/* Content */}
      <div className="relative z-5 p-6 lg:p-8">
        {/* Icon */}
        <div className="mb-4 inline-block p-3 rounded-lg" style={{ background: "oklch(0.72 0.12 75 / 0.1)" }}>
          <IconComponent size={24} className="text-[oklch(0.72_0.12_75)]" />
        </div>

        {/* Title */}
        <h3
          className="text-xl lg:text-2xl font-bold text-[oklch(0.93_0.02_80)] mb-2"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          {special.title}
        </h3>

        {/* Description */}
        <p className="text-[oklch(0.75_0.02_80)] text-sm lg:text-base mb-6 leading-relaxed">
          {special.description}
        </p>

        {/* Pricing */}
        <div className="mb-6 pb-6 border-b border-[oklch(1_0_0/10%)]">
          <div className="flex items-baseline gap-3">
            <span
              className="text-2xl lg:text-3xl font-bold text-[oklch(0.72_0.12_75)]"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              {special.specialPrice}
            </span>
            <span className="text-sm text-[oklch(0.50_0.02_75)] line-through">
              {special.originalPrice}
            </span>
          </div>
        </div>

        {/* Valid until */}
        <div className="flex items-center gap-2 text-sm text-[oklch(0.65_0.02_80)] mb-4">
          <Clock size={16} className="text-[oklch(0.72_0.12_75)]" />
          <span>{special.validUntil}</span>
        </div>

        {/* CTA Button */}
        <button className="w-full btn-gold text-sm py-3 font-semibold">
          Claim Offer
        </button>
      </div>
    </div>
  );
};

export default function SpecialsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="specials"
      ref={ref}
      className="py-24 lg:py-32 overflow-hidden relative"
      style={{
        background: "linear-gradient(180deg, oklch(0.10 0.015 45), oklch(0.12 0.015 45))",
      }}
    >
      {/* Decorative background elements */}
      <div
        className="absolute top-0 right-0 w-96 h-96 opacity-5 pointer-events-none"
        style={{
          background: "radial-gradient(circle, oklch(0.72 0.12 75), transparent)",
          borderRadius: "50%",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 opacity-5 pointer-events-none"
        style={{
          background: "radial-gradient(circle, oklch(0.42 0.18 28), transparent)",
          borderRadius: "50%",
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="section-label mb-4 flex items-center justify-center gap-2">
            <Zap size={16} className="text-[oklch(0.72_0.12_75)]" />
            LIMITED-TIME OFFERS
          </div>
          <h2
            className="section-heading text-[oklch(0.93_0.02_80)] mb-4"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            Weekly{" "}
            <span style={{ color: "oklch(0.72 0.12 75)" }}>
              Specials
            </span>
          </h2>
          <div className="gold-divider" style={{ margin: "1.5rem auto" }} />
          <p
            className="text-[oklch(0.75_0.02_80)] max-w-2xl mx-auto text-base lg:text-lg leading-relaxed"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif" }}
          >
            Discover our rotating selection of premium offers. From Picanha Thursdays to Seafood Extravaganzas, there's always something special waiting for you.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {specials.map((special, idx) => (
            <div
              key={special.id}
              className={`transition-all duration-1000 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${(idx + 1) * 100}ms` }}
            >
              <SpecialCard special={special} />
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div
          className={`mt-16 text-center transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "500ms" }}
        >
          <p className="text-[oklch(0.75_0.02_80)] mb-6 text-base lg:text-lg">
            Want to stay updated on our latest offers?
          </p>
          <a
            href="https://wa.me/254712123456?text=Hi%20Fogo%20Gaucho%2C%20I%27d%20like%20to%20join%20your%20WhatsApp%20updates%20for%20specials%20and%20promotions"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-gold"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Join WhatsApp Updates
          </a>
        </div>
      </div>
    </section>
  );
}
