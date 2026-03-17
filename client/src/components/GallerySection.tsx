/* ============================================================
   GallerySection — Ember & Velvet Design
   Masonry-style grid with lightbox overlay
   ============================================================ */
import { useState, useEffect, useRef } from "react";
import { X, ZoomIn } from "lucide-react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/OObL3xgn7k6u_cbfce704.jpg";
const ABOUT_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/oykO39iFwtyJ_24da4f50.jpg";
const PICANHA_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/DfT37Rpv2fw9_9acfd20e.jpg";
const SEAFOOD_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/d87MOmG8uZiA_335a473d.jpg";
const CAIPIRINHA_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/8wCPyaEEJGvX_4e7645c6.jpg";

const galleryItems = [
  { src: HERO_IMG, alt: "Gaucho carving picanha tableside", span: "col-span-2 row-span-2" },
  { src: PICANHA_IMG, alt: "Grilled picanha beef", span: "col-span-1 row-span-1" },
  { src: CAIPIRINHA_IMG, alt: "Signature caipirinha cocktail", span: "col-span-1 row-span-1" },
  { src: ABOUT_IMG, alt: "Restaurant interior ambiance", span: "col-span-1 row-span-2" },
  { src: SEAFOOD_IMG, alt: "Grilled seafood platter", span: "col-span-1 row-span-1" },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/SCUpAre2mnog_e35c45a8.jpg", alt: "Fine dining table setting", span: "col-span-1 row-span-1" },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/McRkM6iF6UeP_3ae87a69.jpg", alt: "Grilled beef ribs", span: "col-span-1 row-span-1" },
  { src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/empTqHsKQATN_9d95baef.jpg", alt: "Restaurant ambiance", span: "col-span-1 row-span-1" },
];

export default function GallerySection() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <section
      id="gallery"
      ref={ref}
      className="py-24 lg:py-32"
      style={{ background: "oklch(0.10 0.015 45)" }}
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="section-label mb-3">Visual Journey</div>
          <h2
            className="section-heading text-[oklch(0.93_0.02_80)]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            The{" "}
            <span style={{ color: "oklch(0.72 0.12 75)", fontStyle: "italic" }}>
              Experience
            </span>
          </h2>
          <div className="gold-divider mt-4" />
        </div>

        {/* Masonry Grid */}
        <div
          className={`grid grid-cols-2 lg:grid-cols-4 gap-3 auto-rows-[200px] transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className={`relative overflow-hidden group cursor-pointer ${item.span}`}
              onClick={() => setLightbox(item.src)}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={{ background: "oklch(0.08 0.015 45 / 0.6)" }}
              >
                <ZoomIn size={32} className="text-[oklch(0.72_0.12_75)]" />
              </div>
              {/* Gold border on hover */}
              <div
                className="absolute inset-0 border border-[oklch(0.72_0.12_75/0)] group-hover:border-[oklch(0.72_0.12_75/0.5)] transition-all duration-300 pointer-events-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "oklch(0.05 0.01 45 / 0.95)", backdropFilter: "blur(8px)" }}
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-[oklch(0.72_0.12_75)] hover:text-[oklch(0.93_0.02_80)] transition-colors z-10"
            onClick={() => setLightbox(null)}
          >
            <X size={32} />
          </button>
          <img
            src={lightbox}
            alt="Gallery lightbox"
            className="max-w-full max-h-[90vh] object-contain"
            style={{ boxShadow: "0 24px 80px oklch(0 0 0 / 0.8)" }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
