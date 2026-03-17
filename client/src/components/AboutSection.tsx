/* ============================================================
   AboutSection — Ember & Velvet Design
   Split-screen layout: text left, atmospheric image right
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { Flame, Award, Users, Clock } from "lucide-react";

const ABOUT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/oykO39iFwtyJ_24da4f50.jpg";

const stats = [
  { icon: Flame, value: "15+", label: "Cuts of Meat" },
  { icon: Award, value: "4.6★", label: "Average Rating" },
  { icon: Users, value: "5,700+", label: "Happy Guests" },
  { icon: Clock, value: "12PM", label: "Open Daily" },
];

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-24 lg:py-32 overflow-hidden" style={{ background: "oklch(0.10 0.015 45)" }}>
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text Column */}
          <div
            className={`transition-all duration-1000 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <div className="section-label mb-4">Our Story</div>
            <h2
              className="section-heading text-[oklch(0.93_0.02_80)] mb-4"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              The Art of the{" "}
              <span style={{ color: "oklch(0.72 0.12 75)", fontStyle: "italic" }}>
                Churrasco
              </span>
            </h2>
            <div className="gold-divider" style={{ margin: "0 0 1.5rem 0" }} />

            <p
              className="text-[oklch(0.75_0.02_80)] leading-relaxed mb-6"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "1.05rem", fontWeight: 300 }}
            >
              Fogo Gaucho brings the authentic spirit of the Brazilian <em>churrascaria</em> to Kenya. Our <em>rodízio</em> dining experience — meaning "rotation" in Portuguese — is a centuries-old tradition from the pampas of southern Brazil, where skilled <em>gauchos</em> roamed the grasslands and mastered the art of fire-cooked meat.
            </p>
            <p
              className="text-[oklch(0.75_0.02_80)] leading-relaxed mb-8"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "1.05rem", fontWeight: 300 }}
            >
              Our passadores — expert meat carvers — bring a continuous parade of over 15 premium cuts directly to your table, carved tableside to your preferred doneness. Complement your feast with our abundant salad bar, fresh-baked pão de queijo, and indulgent Brazilian desserts. Every visit is a celebration.
            </p>

            {/* Feature list */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                "Premium Rodízio Dining",
                "15+ Cuts of Grilled Meat",
                "Fresh Salad Bar",
                "Authentic Desserts",
                "Signature Cocktails",
                "Private Event Hosting",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-[oklch(0.72_0.12_75)]" />
                  <span
                    style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.85rem", color: "oklch(0.75 0.02 80)" }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-gold"
            >
              Explore Our Menu
            </button>
          </div>

          {/* Image Column */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            {/* Main image */}
            <div className="relative overflow-hidden" style={{ borderRadius: "2px" }}>
              <img
                src={ABOUT_IMG}
                alt="Fogo Gaucho restaurant interior"
                className="w-full h-[500px] lg:h-[600px] object-cover"
              />
              {/* Overlay */}
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(to bottom, transparent 60%, oklch(0.10 0.015 45 / 0.6))" }}
              />
            </div>

            {/* Gold border accent */}
            <div
              className="absolute -top-4 -right-4 w-full h-full border border-[oklch(0.72_0.12_75/0.3)] pointer-events-none"
              style={{ borderRadius: "2px" }}
            />

            {/* Stats overlay */}
            <div className="absolute -bottom-8 left-4 right-4 lg:left-8 lg:right-8">
              <div
                className="grid grid-cols-4 gap-2 p-4 lg:p-6"
                style={{ background: "oklch(0.13 0.018 45 / 0.95)", backdropFilter: "blur(12px)", border: "1px solid oklch(0.72 0.12 75 / 0.2)" }}
              >
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="text-center">
                    <Icon size={16} className="mx-auto mb-1 text-[oklch(0.72_0.12_75)]" />
                    <div
                      style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "1.3rem", color: "oklch(0.72 0.12 75)" }}
                    >
                      {value}
                    </div>
                    <div
                      style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "oklch(0.60 0.02 80)" }}
                    >
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
