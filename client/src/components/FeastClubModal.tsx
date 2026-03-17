import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function FeastClubModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Show modal after 8 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && phone && agreed) {
      // Store the submission (in a real app, this would send to a backend)
      console.log("Feast Club signup:", { email, phone });
      setSubmitted(true);
      
      // Close modal after 2 seconds
      setTimeout(() => {
        setIsOpen(false);
        setEmail("");
        setPhone("");
        setAgreed(false);
        setSubmitted(false);
      }, 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-2xl bg-gradient-to-br from-[oklch(0.95_0.08_75)] to-[oklch(0.92_0.10_70)] rounded-lg shadow-2xl overflow-hidden">
        {/* Close button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 z-10 text-[oklch(0.3_0.05_45)] hover:text-[oklch(0.2_0.05_45)] transition-colors"
        >
          <X size={28} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Left side - Image */}
          <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-[oklch(0.15_0.02_45)] to-[oklch(0.10_0.02_40)] p-8">
            <div className="text-center">
              <div className="text-6xl mb-4">🔥</div>
              <p className="text-[oklch(0.75_0.02_80)] font-serif text-xl italic">
                Premium Churrasco Awaits
              </p>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="p-8 md:p-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[oklch(0.15_0.05_15)] mb-2">
              Join The Feast Club!
            </h2>
            
            <p className="text-[oklch(0.3_0.05_45)] font-serif italic text-lg leading-relaxed mb-6">
              Get exclusive offers, first dibs on special events, and insider perks that'll make every visit unforgettable.
            </p>

            {submitted ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">✓</div>
                <p className="text-[oklch(0.2_0.05_45)] font-serif text-lg">
                  Welcome to the Feast Club!
                </p>
                <p className="text-[oklch(0.4_0.05_45)] text-sm mt-2">
                  Check your email for exclusive offers
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-white/80 border-2 border-[oklch(0.72_0.12_75)] rounded text-[oklch(0.2_0.05_45)] placeholder-[oklch(0.5_0.05_45)] focus:outline-none focus:border-[oklch(0.72_0.12_75)] focus:ring-2 focus:ring-[oklch(0.72_0.12_75)]/20 transition-all"
                  />
                </div>

                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-white/80 border-2 border-[oklch(0.72_0.12_75)] rounded text-[oklch(0.2_0.05_45)] placeholder-[oklch(0.5_0.05_45)] focus:outline-none focus:border-[oklch(0.72_0.12_75)] focus:ring-2 focus:ring-[oklch(0.72_0.12_75)]/20 transition-all"
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 w-5 h-5 accent-[oklch(0.72_0.12_75)] cursor-pointer"
                  />
                  <span className="text-sm text-[oklch(0.3_0.05_45)]">
                    I agree to receive communication from Fogo Gaucho Westlands
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!email || !phone || !agreed}
                  className="w-full py-3 bg-[oklch(0.55_0.25_15)] hover:bg-[oklch(0.50_0.28_15)] disabled:opacity-50 disabled:cursor-not-allowed text-white font-serif font-bold text-lg italic rounded transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  SIGN UP!
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
