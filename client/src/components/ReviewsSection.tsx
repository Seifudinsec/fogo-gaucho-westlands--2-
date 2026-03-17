/* ============================================================
   ReviewsSection — Ember & Velvet Design
   Average rating display + testimonial carousel
   ============================================================ */
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Amara Osei",
    location: "Nairobi, Kenya",
    rating: 5,
    date: "February 2025",
    text: "Absolutely the finest dining experience in Nairobi. The picanha was cooked to absolute perfection — the fat cap rendered beautifully, the meat pink and juicy inside. The passadores are attentive and knowledgeable. A must-visit for any meat lover.",
    avatar: "AO",
  },
  {
    name: "James Kariuki",
    location: "Westlands, Nairobi",
    rating: 5,
    date: "January 2025",
    text: "Brought my family here for a birthday celebration and it exceeded every expectation. The rodízio format is so much fun — the meat just keeps coming! The caipirinha was authentic and refreshing. The ambiance is warm and elegant.",
    avatar: "JK",
  },
  {
    name: "Sophie Müller",
    location: "Visiting from Germany",
    rating: 4,
    date: "March 2025",
    text: "As someone who has been to churrascarias in Brazil, I can say this is the real deal. The costela de boi was fall-off-the-bone tender. The salad bar is impressive with authentic Brazilian sides. The pão de queijo was freshly baked and delicious.",
    avatar: "SM",
  },
  {
    name: "David Njoroge",
    location: "Karen, Nairobi",
    rating: 5,
    date: "December 2024",
    text: "The best steakhouse in East Africa, full stop. We've been coming here for special occasions for two years and it never disappoints. The staff remember your preferences, the meat quality is consistently excellent, and the atmosphere is unmatched.",
    avatar: "DN",
  },
  {
    name: "Priya Sharma",
    location: "Nairobi, Kenya",
    rating: 5,
    date: "February 2025",
    text: "Celebrated our anniversary here and it was magical. The grilled lobster was exceptional — fresh, perfectly cooked, and the garlic butter sauce was divine. The dessert selection is wonderful. The pudim de leite is a must-have.",
    avatar: "PS",
  },
  {
    name: "Michael Odhiambo",
    location: "Kilimani, Nairobi",
    rating: 4,
    date: "January 2025",
    text: "Outstanding food and service. The fraldinha was my personal favourite — so tender and flavourful. The wine list is well-curated with excellent South American selections. Slightly pricey but absolutely worth every shilling for the quality.",
    avatar: "MO",
  },
];

function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <svg key={s} viewBox="0 0 20 20" width={size} height={size} fill={s <= rating ? "oklch(0.72 0.12 75)" : "none"} stroke="oklch(0.72 0.12 75)" strokeWidth="1.5">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const perPage = 3;
  const totalPages = Math.ceil(reviews.length / perPage);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + totalPages) % totalPages);
  const next = () => setCurrent((c) => (c + 1) % totalPages);

  const visible_reviews = reviews.slice(current * perPage, current * perPage + perPage);

  return (
    <section
      id="reviews"
      ref={ref}
      className="py-24 lg:py-32"
      style={{ background: "oklch(0.12 0.016 45)" }}
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="section-label mb-3">What Guests Say</div>
          <h2
            className="section-heading text-[oklch(0.93_0.02_80)]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            Guest{" "}
            <span style={{ color: "oklch(0.72 0.12 75)", fontStyle: "italic" }}>
              Reviews
            </span>
          </h2>
          <div className="gold-divider mt-4" />
        </div>

        {/* Rating Summary */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-8 mb-16 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="text-center">
            <div
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "5rem", lineHeight: 1, color: "oklch(0.72 0.12 75)" }}
            >
              4.6
            </div>
            <StarRating rating={5} size={20} />
            <div
              style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "oklch(0.60 0.02 80)", marginTop: "0.5rem" }}
            >
              Overall Rating
            </div>
          </div>

          <div className="w-px h-20 bg-white/10 hidden sm:block" />

          <div className="space-y-2 min-w-[200px]">
            {[
              { label: "Food Quality", pct: 96 },
              { label: "Service", pct: 94 },
              { label: "Ambiance", pct: 97 },
              { label: "Value", pct: 88 },
            ].map(({ label, pct }) => (
              <div key={label} className="flex items-center gap-3">
                <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.75rem", color: "oklch(0.65 0.02 80)", width: "90px" }}>{label}</span>
                <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: visible ? `${pct}%` : "0%", background: "oklch(0.72 0.12 75)" }}
                  />
                </div>
                <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.75rem", color: "oklch(0.72 0.12 75)", fontWeight: 600 }}>{pct}%</span>
              </div>
            ))}
          </div>

          <div className="w-px h-20 bg-white/10 hidden sm:block" />

          <div className="text-center">
            <div
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "3rem", lineHeight: 1, color: "oklch(0.93 0.02 80)" }}
            >
              5,700+
            </div>
            <div
              style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "oklch(0.60 0.02 80)", marginTop: "0.25rem" }}
            >
              Verified Reviews
            </div>
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {visible_reviews.map((review, i) => (
            <div
              key={review.name}
              className="card-dark p-6"
              style={{
                animation: visible ? `fadeInUp 0.5s ease forwards ${i * 0.1}s` : "none",
                opacity: 0,
              }}
            >
              {/* Quote mark */}
              <div
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "4rem", lineHeight: 0.8, color: "oklch(0.72 0.12 75 / 0.3)", marginBottom: "0.5rem" }}
              >
                "
              </div>

              <p
                style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, fontSize: "0.9rem", color: "oklch(0.75 0.02 80)", lineHeight: 1.7, marginBottom: "1.25rem" }}
              >
                {review.text}
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "oklch(0.72 0.12 75 / 0.2)", color: "oklch(0.72 0.12 75)", fontFamily: "'Raleway', sans-serif", fontWeight: 700, fontSize: "0.75rem" }}
                >
                  {review.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "0.85rem", color: "oklch(0.93 0.02 80)" }}>
                    {review.name}
                  </div>
                  <div style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.7rem", color: "oklch(0.55 0.02 80)" }}>
                    {review.location} · {review.date}
                  </div>
                </div>
                <StarRating rating={review.rating} size={12} />
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-10 h-10 flex items-center justify-center border border-white/15 text-[oklch(0.65_0.02_80)] hover:border-[oklch(0.72_0.12_75)] hover:text-[oklch(0.72_0.12_75)] transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="w-2 h-2 rounded-full transition-all"
              style={{ background: i === current ? "oklch(0.72 0.12 75)" : "oklch(1 0 0 / 20%)" }}
            />
          ))}
          <button
            onClick={next}
            className="w-10 h-10 flex items-center justify-center border border-white/15 text-[oklch(0.65_0.02_80)] hover:border-[oklch(0.72_0.12_75)] hover:text-[oklch(0.72_0.12_75)] transition-all"
          >
            <ChevronRight size={18} />
          </button>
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
