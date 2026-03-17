import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BRANCHES } from './BranchSelector';

export default function BranchesContactSection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-[oklch(0.12_0.01_80)] to-[oklch(0.14_0.01_80)]">
      <div className="container max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-widest text-[oklch(0.75_0.15_80)] uppercase mb-3">
            🌍 Our Locations
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Visit <span className="text-[oklch(0.75_0.15_80)]">Fogo Gaucho</span>
          </h2>
          <p className="text-[oklch(0.65_0.02_80)] max-w-2xl mx-auto">
            Experience authentic Brazilian churrascaria at any of our three premium locations across Nairobi
          </p>
        </div>

        {/* Branches Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {BRANCHES.map((branch, idx) => (
            <div
              key={branch.id}
              className="group relative"
            >
              {/* Card Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.25_0.08_80)] to-[oklch(0.18_0.01_80)] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Card Content */}
              <div className="relative p-8 rounded-lg border border-[oklch(0.25_0.01_80)] group-hover:border-[oklch(0.6_0.1_80)] transition-all duration-300">
                {/* Branch Number */}
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[oklch(0.75_0.15_80)] flex items-center justify-center">
                  <span className="text-[oklch(0.12_0.01_80)] font-bold text-sm">{idx + 1}</span>
                </div>

                {/* Branch Name */}
                <h3
                  className="text-2xl font-bold text-white mb-6"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {branch.name}
                </h3>

                {/* Address */}
                <div className="flex gap-3 mb-5">
                  <MapPin size={20} className="text-[oklch(0.75_0.15_80)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[oklch(0.6_0.02_80)] mb-1">
                      Address
                    </p>
                    <p className="text-[oklch(0.7_0.02_80)] text-sm leading-relaxed">
                      {branch.address}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-3 mb-5">
                  <Phone size={20} className="text-[oklch(0.75_0.15_80)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[oklch(0.6_0.02_80)] mb-1">
                      Phone
                    </p>
                    <a
                      href={`tel:${branch.phone}`}
                      className="text-[oklch(0.75_0.15_80)] hover:text-white transition-colors font-medium"
                    >
                      {branch.phone}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-3 mb-5">
                  <Mail size={20} className="text-[oklch(0.75_0.15_80)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[oklch(0.6_0.02_80)] mb-1">
                      Email
                    </p>
                    <a
                      href={`mailto:${branch.id}@fogogaucho.co.ke`}
                      className="text-[oklch(0.75_0.15_80)] hover:text-white transition-colors text-sm break-all"
                    >
                      {branch.id}@fogogaucho.co.ke
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-3 pt-5 border-t border-[oklch(0.25_0.01_80)]">
                  <Clock size={20} className="text-[oklch(0.75_0.15_80)] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[oklch(0.6_0.02_80)] mb-1">
                      Hours
                    </p>
                    <p className="text-[oklch(0.7_0.02_80)] text-sm">
                      Mon - Sun: 12:00 PM - 10:30 PM
                    </p>
                  </div>
                </div>

                {/* WhatsApp Button */}
                <a
                  href={`https://wa.me/${branch.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20make%20a%20reservation%20at%20Fogo%20Gaucho%20${branch.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all hover:-translate-y-0.5"
                  style={{
                    background: '#25D366',
                    color: 'white',
                    fontFamily: "'Raleway', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    letterSpacing: '0.05em',
                  }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="white">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-[oklch(0.65_0.02_80)] mb-6">
            Can't decide? We're here to help you choose the perfect location
          </p>
          <a
            href="tel:+254712123456"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border-2 border-[oklch(0.75_0.15_80)] text-[oklch(0.75_0.15_80)] hover:bg-[oklch(0.75_0.15_80)] hover:text-[oklch(0.12_0.01_80)] transition-all font-semibold"
          >
            <Phone size={18} />
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
