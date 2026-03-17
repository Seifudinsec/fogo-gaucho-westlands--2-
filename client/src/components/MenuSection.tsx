/* ============================================================
   MenuSection — Ember & Velvet Design
   Tabbed menu categories with card grid
   ============================================================ */
import { useState, useEffect, useRef } from "react";

const PICANHA_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/DfT37Rpv2fw9_9acfd20e.jpg";
const SEAFOOD_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/oykO39iFwtyJ_24da4f50.jpg";
const CAIPIRINHA_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/caipirinha-5J5ZCvxXPWhqFbbDAoNJoC.webp";

type MenuItem = {
  name: string;
  description: string;
  price: string;
  image: string;
  badge?: string;
};

type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

const menuData: MenuCategory[] = [
  {
    id: "meats",
    label: "Grilled Meats",
    items: [
      {
        name: "Picanha",
        description: "Brazil's most prized cut — rump cap with a thick fat cap, seasoned with rock salt and slow-roasted over open flame. Served medium-rare.",
        price: "KES 2,800",
        image: PICANHA_IMG,
        badge: "Signature",
      },
      {
        name: "Fraldinha",
        description: "Bottom sirloin flap, marinated overnight in chimichurri and garlic. Tender, juicy, and full of bold Brazilian flavour.",
        price: "KES 2,400",
        image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/8wCPyaEEJGvX_4e7645c6.jpg",
      },
      {
        name: "Costela de Boi",
        description: "Prime beef short ribs slow-cooked for 8 hours over charcoal, then finished on the grill. Fall-off-the-bone perfection.",
        price: "KES 3,200",
        image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/McRkM6iF6UeP_3ae87a69.jpg",
        badge: "Chef's Pick",
      },
      {
        name: "Cordeiro",
        description: "Herb-crusted lamb leg, marinated in rosemary, garlic, and lemon. Carved tableside to your preferred doneness.",
        price: "KES 3,500",
        image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/OObL3xgn7k6u_cbfce704.jpg",
      },
      {
        name: "Linguiça",
        description: "Traditional Brazilian pork sausage seasoned with garlic, paprika, and herbs. Grilled until perfectly charred.",
        price: "KES 1,800",
        image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/8wCPyaEEJGvX_4e7645c6.jpg",
      },
      {
        name: "Frango",
        description: "Free-range chicken thighs marinated in citrus and spices, grilled over wood fire. Crispy skin, juicy interior.",
        price: "KES 1,600",
        image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/DfT37Rpv2fw9_9acfd20e.jpg",
      },
    ],
  },
  {
    id: "seafood",
    label: "Seafood",
    items: [
      {
        name: "Camarão Gigante",
        description: "Jumbo tiger prawns marinated in garlic butter and fresh herbs, grilled over charcoal and served with chimichurri.",
        price: "KES 3,800",
        image: SEAFOOD_IMG,
        badge: "Popular",
      },
      {
        name: "Lagosta Grelhada",
        description: "Whole grilled lobster tail basted in garlic, butter, and lemon. A luxurious addition to your rodízio experience.",
        price: "KES 5,500",
        image: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=600&q=80",
        badge: "Premium",
      },
      {
        name: "Salmão Defumado",
        description: "Atlantic salmon fillet slow-smoked over applewood, served with a dill cream sauce and capers.",
        price: "KES 2,900",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80",
      },
      {
        name: "Polvo Grelhado",
        description: "Tender grilled octopus with crispy char, served with roasted peppers, olives, and a citrus vinaigrette.",
        price: "KES 3,200",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80",
      },
    ],
  },
  {
    id: "salad",
    label: "Salad Bar",
    items: [
      {
        name: "Pão de Queijo",
        description: "Freshly baked Brazilian cheese bread — light, airy, and irresistibly cheesy. Served warm throughout your meal.",
        price: "Included",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
      },
      {
        name: "Feijoada",
        description: "Brazil's national dish — a rich black bean stew with smoked meats, served with farofa and orange slices.",
        price: "KES 1,200",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80",
        badge: "Traditional",
      },
      {
        name: "Salada Tropical",
        description: "Fresh mixed greens with mango, papaya, avocado, and a passion fruit vinaigrette. A vibrant Brazilian classic.",
        price: "Included",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
      },
      {
        name: "Vinagrete",
        description: "Traditional Brazilian tomato and onion salsa with fresh parsley, vinegar, and olive oil. The perfect accompaniment.",
        price: "Included",
        image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&q=80",
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      {
        name: "Pudim de Leite",
        description: "Classic Brazilian caramel flan — silky smooth, with a rich caramel sauce. A beloved national dessert.",
        price: "KES 800",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80",
        badge: "Classic",
      },
      {
        name: "Brigadeiro",
        description: "Brazil's iconic chocolate truffle — rolled in chocolate sprinkles. Made fresh daily in our kitchen.",
        price: "KES 600",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80",
      },
      {
        name: "Mousse de Maracujá",
        description: "Light and airy passion fruit mousse with a tangy-sweet balance. Topped with fresh passion fruit seeds.",
        price: "KES 750",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&q=80",
      },
      {
        name: "Torta de Limão",
        description: "Brazilian lime tart with a buttery pastry crust, zesty lime curd, and a cloud of meringue.",
        price: "KES 850",
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&q=80",
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      {
        name: "Caipirinha",
        description: "Brazil's national cocktail — fresh lime, sugar, and premium cachaça over crushed ice. The perfect pairing.",
        price: "KES 1,200",
        image: CAIPIRINHA_IMG,
        badge: "Signature",
      },
      {
        name: "Caipiroska",
        description: "A vodka twist on the classic caipirinha, with fresh lime, sugar, and premium vodka. Light and refreshing.",
        price: "KES 1,200",
        image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=600&q=80",
      },
      {
        name: "Vinho Tinto",
        description: "Curated selection of South American red wines — Malbec, Cabernet Sauvignon, and Carmenère. Ask for our wine list.",
        price: "From KES 1,500",
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80",
      },
      {
        name: "Guaraná Antarctica",
        description: "Brazil's beloved soft drink — a sweet, fruity guaraná berry soda. The authentic non-alcoholic choice.",
        price: "KES 400",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&q=80",
      },
    ],
  },
];

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState("meats");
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

  const activeCategory = menuData.find((c) => c.id === activeTab)!;

  return (
    <section
      id="menu"
      ref={ref}
      className="py-24 lg:py-32"
      style={{ background: "oklch(0.12 0.016 45)" }}
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="section-label mb-3">Our Offerings</div>
          <h2
            className="section-heading text-[oklch(0.93_0.02_80)]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            The{" "}
            <span style={{ color: "oklch(0.72 0.12 75)", fontStyle: "italic" }}>
              Fogo Gaucho
            </span>{" "}
            Menu
          </h2>
          <div className="gold-divider mt-4" />
          <p
            className="text-[oklch(0.65_0.02_80)] mt-4 max-w-xl mx-auto"
            style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, fontSize: "1rem" }}
          >
            Every dish is crafted with passion, sourced with care, and served with the warmth of Brazilian hospitality.
          </p>
        </div>

        {/* Tabs */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          {menuData.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className="nav-font px-5 py-2.5 transition-all duration-300"
              style={{
                background: activeTab === cat.id ? "oklch(0.72 0.12 75)" : "transparent",
                color: activeTab === cat.id ? "oklch(0.10 0.015 45)" : "oklch(0.65 0.02 80)",
                border: `1px solid ${activeTab === cat.id ? "oklch(0.72 0.12 75)" : "oklch(1 0 0 / 15%)"}`,
                fontSize: "0.75rem",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeCategory.items.map((item, i) => (
            <div
              key={item.name}
              className="card-dark overflow-hidden group"
              style={{
                animation: visible ? `fadeInUp 0.5s ease forwards ${i * 0.08}s` : "none",
                opacity: 0,
              }}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, oklch(0.14 0.018 45 / 0.8) 0%, transparent 60%)" }}
                />
                {item.badge && (
                  <div
                    className="absolute top-3 right-3 px-2 py-0.5"
                    style={{
                      background: "oklch(0.72 0.12 75)",
                      color: "oklch(0.10 0.015 45)",
                      fontFamily: "'Raleway', sans-serif",
                      fontSize: "0.6rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    {item.badge}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "1.3rem", color: "oklch(0.93 0.02 80)" }}
                  >
                    {item.name}
                  </h3>
                  <span
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", fontSize: "1rem", color: "oklch(0.72 0.12 75)", whiteSpace: "nowrap" }}
                  >
                    {item.price}
                  </span>
                </div>
                <p
                  style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, fontSize: "0.85rem", color: "oklch(0.65 0.02 80)", lineHeight: 1.6 }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Rodizio note */}
        <div
          className={`mt-12 text-center transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div
            className="inline-block px-8 py-4"
            style={{ border: "1px solid oklch(0.72 0.12 75 / 0.3)", background: "oklch(0.13 0.018 45 / 0.5)" }}
          >
            <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontStyle: "italic", fontSize: "0.95rem", color: "oklch(0.72 0.12 75)" }}>
              Rodízio Experience — All-you-can-eat grilled meats, salad bar & sides
            </p>
            <p style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "1.4rem", color: "oklch(0.93 0.02 80)", marginTop: "0.25rem" }}>
              KES 3,500 per person
            </p>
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
