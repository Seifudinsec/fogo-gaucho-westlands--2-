/* ============================================================
   HeroSection — Ember & Velvet Design
   Full-bleed cinematic hero with parallax and animated text
   Background: AI-generated gaucho carving picanha image
   Text: Cormorant Garamond display, Raleway UI
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/hero-bg-3ZZdwjCsXxjoTmYbFdSeeu.webp";

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-end overflow-hidden pt-0"
      style={{ background: "oklch(0.08 0.015 45)", marginTop: "-1px" }}
    >
      {/* Background Image with parallax */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          transform: `translateY(${scrollY * 0.3}px)`,
          willChange: "transform",
        }}
      />

      {/* Gradient overlay — left-anchored for text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(105deg, oklch(0.07 0.015 45 / 0.95) 0%, oklch(0.07 0.015 45 / 0.75) 45%, oklch(0.07 0.015 45 / 0.15) 100%)",
        }}
      />

      {/* Bottom gradient for smooth section transition */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{
          background: "linear-gradient(to top, oklch(0.10 0.015 45), transparent)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 pb-24 lg:pb-32 pt-32">
        <div className="max-w-2xl">
          {/* Label */}
          <div
            className={`section-label mb-4 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "0.1s" }}
          >
            Est. Kenya · Brazilian Steakhouse
          </div>

          {/* Main heading */}
          <h1
            className={`section-heading text-[oklch(0.93_0.02_80)] mb-2 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{
              fontSize: "clamp(3.2rem, 7.5vw, 5.8rem)",
              transitionDelay: "0.2s",
              textShadow: "0 4px 24px oklch(0 0 0 / 0.5)",
            }}
          >
            Fogo Gaucho
          </h1>
          <h2
            className={`section-heading text-[oklch(0.72_0.12_75)] mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{
              fontSize: "clamp(2rem, 4.5vw, 3.2rem)",
              fontStyle: "italic",
              fontWeight: 400,
              transitionDelay: "0.3s",
            }}
          >
            Brazilian Steakhouse
          </h2>

          {/* Gold divider */}
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "0.4s" }}
          >
            <div className="w-16 h-px bg-[oklch(0.72_0.12_75)] mb-6" />
          </div>

          {/* Tagline */}
          <p
            className={`text-[oklch(0.80_0.02_80)] mb-10 leading-relaxed transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontSize: "clamp(1.1rem, 2.2vw, 1.4rem)",
              fontWeight: 300,
              fontStyle: "italic",
              transitionDelay: "0.5s",
              maxWidth: "480px",
            }}
          >
            Authentic Brazilian Churrascaria Experience in Kenya
          </p>

          {/* Buttons */}
          <div
            className={`flex flex-wrap gap-4 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "0.6s" }}
          >
            <button
              onClick={() => document.querySelector("#reservation")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-gold"
            >
              Reserve a Table
            </button>
            <button
              onClick={() => document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-outline-gold"
            >
              View Menu
            </button>
            <button
              onClick={() => document.querySelector("#order")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-outline-gold"
            >
              Order Online
            </button>
          </div>

          {/* Rating badge */}
          <div
            className={`mt-10 flex items-center gap-3 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "0.7s" }}
          >
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map((s) => (
                <svg key={s} viewBox="0 0 20 20" width="16" height="16" fill={s <= 4 ? "oklch(0.72 0.12 75)" : "none"} stroke="oklch(0.72 0.12 75)" strokeWidth="1.5">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.85rem", color: "oklch(0.72 0.12 75)", fontWeight: 600 }}>
              4.6
            </span>
            <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.8rem", color: "oklch(0.65 0.02 80)" }}>
              · 5,700+ reviews
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-[oklch(0.72_0.12_75)] hover:text-[oklch(0.82_0.10_78)] transition-colors animate-bounce"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
