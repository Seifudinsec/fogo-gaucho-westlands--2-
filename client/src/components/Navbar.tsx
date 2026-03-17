/* ============================================================
   Navbar — Ember & Velvet Design
   Fixed top nav with transparent-to-dark scroll behavior
   Font: Raleway (nav-font class)
   ============================================================ */
import { useState, useEffect } from "react";
import { Menu, X, Flame } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Specials", href: "#specials" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[oklch(0.10_0.015_45/0.97)] backdrop-blur-md shadow-2xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20 gap-4 lg:gap-8">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex items-center gap-2 group flex-shrink-0"
          >
            <div className="relative">
              <Flame
                size={24}
                className="text-[oklch(0.72_0.12_75)] group-hover:text-[oklch(0.82_0.10_78)] transition-colors"
                fill="oklch(0.72 0.12 75 / 0.3)"
              />
            </div>
            <div>
              <div
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "1.1rem", letterSpacing: "0.05em", lineHeight: 1 }}
                className="text-[oklch(0.93_0.02_80)]"
              >
                Fogo Gaucho
              </div>
              <div
                style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 500, fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase" }}
                className="text-[oklch(0.72_0.12_75)]"
              >
                Brazilian Steakhouse
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6 flex-1 justify-center">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="nav-font text-[oklch(0.75_0.02_80)] hover:text-[oklch(0.72_0.12_75)] transition-colors relative group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[oklch(0.72_0.12_75)] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* CTA + Mobile */}
          <div className="flex items-center gap-3 lg:gap-4 flex-shrink-0">
            <button
              onClick={() => handleNavClick("#reservation")}
              className="hidden lg:block btn-gold text-sm px-4 lg:px-6 py-2.5 whitespace-nowrap"
            >
              Reserve a Table
            </button>
            {/* WhatsApp */}
            <a
              href="https://wa.me/254712123456?text=Hello%2C%20I%20would%20like%20to%20make%20a%20reservation%20at%20Fogo%20Gaucho%20Westlands"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:flex items-center gap-1.5 text-[oklch(0.72_0.12_75)] hover:text-[oklch(0.82_0.10_78)] transition-colors flex-shrink-0"
              title="WhatsApp Reservation"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
            {/* Mobile menu toggle */}
            <button
              className="lg:hidden text-[oklch(0.93_0.02_80)] hover:text-[oklch(0.72_0.12_75)] transition-colors flex-shrink-0"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[oklch(0.10_0.015_45/0.98)] backdrop-blur-md border-t border-white/5 py-4">
          <div className="container mx-auto px-6 flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="nav-font text-[oklch(0.75_0.02_80)] hover:text-[oklch(0.72_0.12_75)] transition-colors text-left py-2 border-b border-white/5"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("#reservation")}
              className="btn-gold text-sm mt-2"
            >
              Reserve a Table
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
