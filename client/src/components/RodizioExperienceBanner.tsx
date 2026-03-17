/* ============================================================
   RodizioExperienceBanner — Full-width dark gold banner
   Highlights the rodizio experience with key features
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { Flame } from "lucide-react";

const features = [
  { number: "15+", label: "Premium Cuts" },
  { number: "∞", label: "Unlimited Servings" },
  { number: "30+", label: "Salad Bar Items" },
  { number: "2h+", label: "Dining Experience" },
];

export default function RodizioExperienceBanner() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="py-16"
      style={{
        background: "linear-gradient(135deg, oklch(0.15 0.025 50) 0%, oklch(0.12 0.020 45) 50%, oklch(0.15 0.025 50) 100%)",
        borderTop: "1px solid oklch(0.72 0.12 75 / 0.15)",
        borderBottom: "1px solid oklch(0.72 0.12 75 / 0.15)",
      }}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div
          className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          {/* Left: text */}
          <div className="text-center lg:text-left flex-1">
            <div className="flex items-center gap-2 justify-center lg:justify-start mb-2">
              <Flame size={16} className="text-[oklch(0.72_0.12_75)]" fill="oklch(0.72 0.12 75 / 0.4)" />
              <span className="section-label">The Rodízio Experience</span>
            </div>
            <h3
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "clamp(1.8rem, 3vw, 2.5rem)", color: "oklch(0.93 0.02 80)", lineHeight: 1.2 }}
            >
              All-You-Can-Eat{" "}
              <span style={{ color: "oklch(0.72 0.12 75)", fontStyle: "italic" }}>
                Premium Meats
              </span>
            </h3>
            <p
              style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, fontSize: "0.95rem", color: "oklch(0.65 0.02 80)", marginTop: "0.75rem", maxWidth: "400px" }}
            >
              Our passadores bring a continuous parade of freshly carved meats to your table until you say stop.
            </p>
          </div>

          {/* Divider */}
          <div className="w-px h-20 bg-white/10 hidden lg:block" />

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 lg:gap-12 flex-1">
            {features.map(({ number, label }, i) => (
              <div
                key={label}
                className="text-center"
                style={{
                  animation: visible ? `fadeInUp 0.5s ease forwards ${i * 0.1}s` : "none",
                  opacity: 0,
                }}
              >
                <div
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "2.5rem", color: "oklch(0.72 0.12 75)", lineHeight: 1 }}
                >
                  {number}
                </div>
                <div
                  style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "oklch(0.60 0.02 80)", marginTop: "0.25rem" }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="w-px h-20 bg-white/10 hidden lg:block" />

          {/* CTA */}
          <div className="text-center lg:text-right">
            <div
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontSize: "1rem", color: "oklch(0.72 0.12 75)", marginBottom: "0.25rem" }}
            >
              Per person
            </div>
            <div
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "2rem", color: "oklch(0.93 0.02 80)" }}
            >
              KES 3,500
            </div>
            <button
              onClick={() => document.querySelector("#reservation")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-gold mt-3"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
