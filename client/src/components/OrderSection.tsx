/* ============================================================
   OrderSection — Ember & Velvet Design
   Order options: Dine-in, Takeaway, Contactless Delivery
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { UtensilsCrossed, ShoppingBag, Bike, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import BranchSelector, { Branch } from "./BranchSelector";

const orderOptions = [
  {
    icon: UtensilsCrossed,
    title: "Dine-In",
    subtitle: "The Full Experience",
    description: "Enjoy the complete Fogo Gaucho rodízio experience in our elegant dining room. Unlimited premium cuts carved tableside, full salad bar access, and impeccable service.",
    cta: "Reserve a Table",
    href: "#reservation",
    highlight: true,
    badge: "Recommended",
  },
  {
    icon: ShoppingBag,
    title: "Takeaway",
    subtitle: "Bring the Feast Home",
    description: "Order your favourite cuts, sides, and desserts to enjoy at home. Packed fresh and ready within 30–45 minutes. Available for collection from our Westlands location.",
    cta: "Order for Takeaway",
    href: "https://wa.me/254712123456?text=Hello%2C%20I%20would%20like%20to%20place%20a%20takeaway%20order",
    highlight: false,
    badge: null,
  },
  {
    icon: Bike,
    title: "Contactless Delivery",
    subtitle: "Delivered to Your Door",
    description: "We deliver within a 10km radius of Westlands. Contactless delivery available. Minimum order KES 2,000. Estimated delivery time: 45–60 minutes.",
    cta: "Order Delivery",
    href: "https://wa.me/254712123456?text=Hello%2C%20I%20would%20like%20to%20place%20a%20delivery%20order",
    highlight: false,
    badge: null,
  },
];

export default function OrderSection() {
  const [visible, setVisible] = useState(false);
  const [showBranchSelector, setShowBranchSelector] = useState(false);
  const [selectedOrderType, setSelectedOrderType] = useState<'takeaway' | 'delivery' | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleCta = (option: typeof orderOptions[0]) => {
    if (option.href.startsWith("#")) {
      document.querySelector(option.href)?.scrollIntoView({ behavior: "smooth" });
    } else if (option.title === "Takeaway") {
      setSelectedOrderType('takeaway');
      setShowBranchSelector(true);
    } else if (option.title === "Contactless Delivery") {
      setSelectedOrderType('delivery');
      setShowBranchSelector(true);
    } else {
      window.open(option.href, "_blank");
    }
  };

  const handleBranchSelect = (branch: Branch) => {
    const message = selectedOrderType === 'takeaway' 
      ? `Hello%2C%20I%20would%20like%20to%20place%20a%20takeaway%20order%20at%20Fogo%20Gaucho%20${branch.name}`
      : `Hello%2C%20I%20would%20like%20to%20place%20a%20delivery%20order%20at%20Fogo%20Gaucho%20${branch.name}`;
    window.open(`https://wa.me/${branch.whatsapp}?text=${message}`, "_blank");
    setShowBranchSelector(false);
  };

  return (
    <>
      <section
        id="order"
        ref={ref}
        className="py-24 lg:py-32"
        style={{ background: "oklch(0.10 0.015 45)" }}
      >
        <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="section-label mb-3">Enjoy Fogo Gaucho</div>
          <h2
            className="section-heading text-[oklch(0.93_0.02_80)]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            Order{" "}
            <span style={{ color: "oklch(0.72 0.12 75)", fontStyle: "italic" }}>
              Online
            </span>
          </h2>
          <div className="gold-divider mt-4" />
          <p
            className="text-[oklch(0.65_0.02_80)] mt-4 max-w-xl mx-auto"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, fontSize: "1rem" }}
          >
            Whether you're joining us in person or enjoying our flavours at home, we have you covered.
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {orderOptions.map((option, i) => {
            const Icon = option.icon;
            return (
              <div
                key={option.title}
                className="relative group cursor-pointer"
                style={{
                  animation: visible ? `fadeInUp 0.5s ease forwards ${i * 0.15}s` : "none",
                  opacity: 0,
                }}
                onClick={() => handleCta(option)}
              >
                <div
                  className="h-full p-8 transition-all duration-300"
                  style={{
                    background: option.highlight
                      ? "linear-gradient(135deg, oklch(0.72 0.12 75 / 0.15), oklch(0.42 0.18 28 / 0.1))"
                      : "oklch(0.14 0.018 45)",
                    border: `1px solid ${option.highlight ? "oklch(0.72 0.12 75 / 0.5)" : "oklch(1 0 0 / 8%)"}`,
                  }}
                >
                  {/* Badge */}
                  {option.badge && (
                    <div
                      className="inline-block px-3 py-0.5 mb-4"
                      style={{
                        background: "oklch(0.72 0.12 75)",
                        color: "oklch(0.10 0.015 45)",
                        fontFamily: "'Raleway', sans-serif",
                        fontSize: "0.6rem",
                        fontWeight: 700,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                      }}
                    >
                      {option.badge}
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className="w-14 h-14 flex items-center justify-center mb-6"
                    style={{
                      background: option.highlight ? "oklch(0.72 0.12 75 / 0.2)" : "oklch(0.18 0.02 45)",
                      border: `1px solid ${option.highlight ? "oklch(0.72 0.12 75 / 0.4)" : "oklch(1 0 0 / 10%)"}`,
                    }}
                  >
                    <Icon size={24} style={{ color: "oklch(0.72 0.12 75)" }} />
                  </div>

                  {/* Text */}
                  <h3
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "1.6rem", color: "oklch(0.93 0.02 80)", marginBottom: "0.25rem" }}
                  >
                    {option.title}
                  </h3>
                  <p
                    style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.7rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "oklch(0.72 0.12 75)", marginBottom: "1rem" }}
                  >
                    {option.subtitle}
                  </p>
                  <p
                    style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, fontSize: "0.9rem", color: "oklch(0.65 0.02 80)", lineHeight: 1.7, marginBottom: "1.5rem" }}
                  >
                    {option.description}
                  </p>

                  {/* CTA */}
                  <div
                    className="flex items-center gap-2 group-hover:gap-3 transition-all"
                    style={{ color: "oklch(0.72 0.12 75)", fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "0.8rem", letterSpacing: "0.08em", textTransform: "uppercase" }}
                  >
                    {option.cta}
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Delivery partners note */}
        <div
          className={`mt-10 text-center transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.75rem", color: "oklch(0.50 0.02 75)", letterSpacing: "0.05em" }}>
            Also available on Glovo · Jumia Food · Bolt Food
          </p>
        </div>
        </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      </section>

      <BranchSelector
        isOpen={showBranchSelector}
        onClose={() => setShowBranchSelector(false)}
        onSelectBranch={handleBranchSelect}
        actionType={selectedOrderType === 'takeaway' ? 'order' : 'delivery'}
      />
    </>
  );
}
