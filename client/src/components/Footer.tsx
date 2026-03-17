/* ============================================================
   Footer — Ember & Velvet Design
   Dark footer with gold accents, quick links, social media
   ============================================================ */
import { Flame, Instagram, Facebook, Twitter, MapPin, Phone, Clock } from "lucide-react";

const quickLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Reservations", href: "#reservation" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Order Online", href: "#order" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/fogogauchowestlands", label: "Instagram" },
  { icon: Facebook, href: "https://facebook.com/fogogauchowestlands", label: "Facebook" },
  { icon: Twitter, href: "https://twitter.com/fogogaucho", label: "Twitter" },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "oklch(0.08 0.012 45)", borderTop: "1px solid oklch(0.72 0.12 75 / 0.15)" }}>
      {/* Main footer */}
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Flame size={22} className="text-[oklch(0.72_0.12_75)]" fill="oklch(0.72 0.12 75 / 0.3)" />
              <div>
                <div
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "1.1rem", color: "oklch(0.93 0.02 80)" }}
                >
                  Fogo Gaucho
                </div>
                <div
                  style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 500, fontSize: "0.6rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "oklch(0.72 0.12 75)" }}
                >
                  Westlands · Nairobi
                </div>
              </div>
            </div>
            <p
              style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, fontSize: "0.85rem", color: "oklch(0.55 0.02 75)", lineHeight: 1.7, marginBottom: "1.25rem" }}
            >
              Nairobi's premier Brazilian churrascaria, bringing the authentic spirit of the gaucho tradition to Westlands.
            </p>
            <div className="flex gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 flex items-center justify-center transition-all hover:text-[oklch(0.72_0.12_75)]"
                  style={{ background: "oklch(0.12 0.015 45)", border: "1px solid oklch(1 0 0 / 8%)", color: "oklch(0.55 0.02 75)" }}
                  title={label}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "oklch(0.72 0.12 75)", marginBottom: "1rem" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.85rem", color: "oklch(0.60 0.02 80)", transition: "color 0.2s" }}
                    className="hover:text-[oklch(0.72_0.12_75)] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "oklch(0.72 0.12 75)", marginBottom: "1rem" }}
            >
              Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin size={13} className="text-[oklch(0.72_0.12_75)] mt-0.5 flex-shrink-0" />
                <span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, fontSize: "0.82rem", color: "oklch(0.60 0.02 80)", lineHeight: 1.6 }}>
                  Viking House, Ground Floor,<br />Off Waiyaki Way, Westlands,<br />Nairobi, Kenya
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-[oklch(0.72_0.12_75)] flex-shrink-0" />
                <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.82rem", color: "oklch(0.60 0.02 80)" }}>
                  +254 712 123456
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={13} className="text-[oklch(0.72_0.12_75)] flex-shrink-0" />
                <span style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.82rem", color: "oklch(0.60 0.02 80)" }}>
                  Daily: 12:00 PM – Late
                </span>
              </div>
            </div>
          </div>

          {/* Newsletter / WhatsApp */}
          <div>
            <h4
              style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "oklch(0.72 0.12 75)", marginBottom: "1rem" }}
            >
              Stay Connected
            </h4>
            <p
              style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, fontSize: "0.82rem", color: "oklch(0.55 0.02 75)", lineHeight: 1.6, marginBottom: "1rem" }}
            >
              Get exclusive offers, event invites, and updates from Fogo Gaucho.
            </p>
            <a
              href="https://wa.me/254712123456?text=Hello%2C%20I%20would%20like%20to%20receive%20updates%20from%20Fogo%20Gaucho%20Westlands"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 transition-all hover:opacity-90"
              style={{ background: "#25D366", color: "white", fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.05em", display: "inline-flex" }}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Join WhatsApp Updates
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{ borderTop: "1px solid oklch(1 0 0 / 6%)" }}
      >
        <div className="container mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.72rem", color: "oklch(0.45 0.02 75)" }}
          >
            © {new Date().getFullYear()} Fogo Gaucho Westlands. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <span
                key={item}
                style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.72rem", color: "oklch(0.45 0.02 75)", cursor: "pointer" }}
                className="hover:text-[oklch(0.72_0.12_75)] transition-colors"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
