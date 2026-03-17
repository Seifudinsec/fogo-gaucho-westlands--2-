/* ============================================================
   LocationSection — Ember & Velvet Design
   Contact info + Multi-branch Google Maps embeds
   ============================================================ */
import { useEffect, useRef, useState } from "react";
import { MapPin, Phone, Clock, Mail, Instagram, Facebook, Twitter } from "lucide-react";

const BRANCH_MAPS = {
  westlands: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8472377290896!2d36.79825207577212!3d-1.2641481356039923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f176a83dd219d%3A0x287fbaf514deeb17!2sFogo%20Gaucho%20Westlands!5e0!3m2!1sen!2ske!4v1773725786706!5m2!1sen!2ske",
  kilimani: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7945332854!2d36.7934!3d-1.2896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1a1a1a1a1a1d%3A0x1a1a1a1a1a1a1a1a!2sFogo%20Gaucho%20Kilimani!5e0!3m2!1sen!2ske!4v1773725786706!5m2!1sen!2ske",
  mombasa: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.5!2d39.2!3d-4.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sFogo%20Gaucho%20Mombasa!5e0!3m2!1sen!2ske!4v1773725786706!5m2!1sen!2ske",
};

export default function LocationSection() {
  const [visible, setVisible] = useState(false);
  const [activeBranch, setActiveBranch] = useState<"westlands" | "kilimani" | "mombasa">("westlands");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const branchDetails = {
    westlands: {
      address: ["Viking House, Ground Floor", "Off Waiyaki Way, Westlands", "Nairobi, Kenya"],
      phone: ["+254 712 123456"],
    },
    kilimani: {
      address: ["Galana Plaza, Ground Floor", "Off Argwings Khodhek Road, Kilimani", "Nairobi, Kenya"],
      phone: ["+254 715 414141"],
    },
    mombasa: {
      address: ["Mombasa Road", "Nairobi, Kenya"],
      phone: ["+254 701 111444"],
    },
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-24 lg:py-32"
      style={{ background: "oklch(0.12 0.016 45)" }}
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          <div className="section-label mb-3">Find Us</div>
          <h2
            className="section-heading text-[oklch(0.93_0.02_80)]"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            Location &{" "}
            <span style={{ color: "oklch(0.72 0.12 75)", fontStyle: "italic" }}>
              Contact
            </span>
          </h2>
          <div className="gold-divider mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <div className="space-y-6 mb-10">
              {[
                {
                  icon: MapPin,
                  title: "Address",
                  lines: branchDetails[activeBranch].address,
                },
                {
                  icon: Phone,
                  title: "Phone",
                  lines: branchDetails[activeBranch].phone,
                },
                {
                  icon: Mail,
                  title: "Email",
                  lines: [`${activeBranch}@fogogaucho.co.ke`],
                },
                {
                  icon: Clock,
                  title: "Opening Hours",
                  lines: [
                    "Monday – Sunday: 12:00 PM – 10:30 PM",
                  ],
                },
              ].map(({ icon: Icon, title, lines }) => (
                <div key={title} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "oklch(0.72 0.12 75 / 0.15)", border: "1px solid oklch(0.72 0.12 75 / 0.3)" }}
                  >
                    <Icon size={16} className="text-[oklch(0.72_0.12_75)]" />
                  </div>
                  <div>
                    <div
                      style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "oklch(0.72 0.12 75)", marginBottom: "0.25rem" }}
                    >
                      {title}
                    </div>
                    {lines.map((line) => (
                      <div
                        key={line}
                        style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, fontSize: "0.9rem", color: "oklch(0.75 0.02 80)", lineHeight: 1.8 }}
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Branch Selector Buttons */}
            <div className="mb-10">
              <div className="section-label mb-4">Select Branch</div>
              <div className="flex flex-wrap gap-3">
                {(["westlands", "kilimani", "mombasa"] as const).map((branch) => (
                  <button
                    key={branch}
                    onClick={() => setActiveBranch(branch)}
                    className={`px-6 py-2 rounded-lg transition-all capitalize font-semibold text-sm ${
                      activeBranch === branch
                        ? "bg-[oklch(0.72_0.12_75)] text-[oklch(0.12_0.01_80)]"
                        : "bg-[oklch(0.18_0.01_80)] text-[oklch(0.72_0.12_75)] border border-[oklch(0.72_0.12_75_/_0.3)] hover:border-[oklch(0.72_0.12_75)]"
                    }`}
                  >
                    {branch}
                  </button>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div>
              <div className="section-label mb-4">Follow Us</div>
              <div className="flex gap-3">
                {[
                  { icon: Instagram, href: "https://instagram.com/fogogauchowestlands", label: "Instagram" },
                  { icon: Facebook, href: "https://facebook.com/fogogauchowestlands", label: "Facebook" },
                  { icon: Twitter, href: "https://twitter.com/fogogaucho", label: "Twitter" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center transition-all hover:-translate-y-0.5"
                    style={{ background: "oklch(0.14 0.018 45)", border: "1px solid oklch(1 0 0 / 10%)", color: "oklch(0.65 0.02 80)" }}
                    title={label}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.72 0.12 75 / 0.5)";
                      (e.currentTarget as HTMLElement).style.color = "oklch(0.72 0.12 75)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "oklch(1 0 0 / 10%)";
                      (e.currentTarget as HTMLElement).style.color = "oklch(0.65 0.02 80)";
                    }}
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Map */}
          <div
            className={`transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            <div
              className="overflow-hidden w-full rounded-lg"
              style={{ height: "420px", border: "1px solid oklch(0.72 0.12 75 / 0.2)" }}
            >
              <iframe
                key={activeBranch}
                src={BRANCH_MAPS[activeBranch]}
                width="100%"
                height="100%"
                style={{ border: "none" }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
