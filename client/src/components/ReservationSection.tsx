/*
   ReservationSection — Ember & Velvet Design
   Full-width dark form with gold accents + branch selector
   ============================================================ */
import { useState, useEffect, useRef } from "react";
import { Calendar, Clock, Users, Phone, User, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import BranchSelector, { Branch } from "./BranchSelector";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663443087672/8qEE8dtSC3L8WNevjxNtNi/hero-bg-3ZZdwjCsXxjoTmYbFdSeeu.webp";

export default function ReservationSection() {
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showBranchSelector, setShowBranchSelector] = useState(false);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    occasion: "",
    notes: "",
  });
  const ref = useRef<HTMLDivElement>(null);

  // tRPC mutation for creating reservations
  const createReservation = trpc.reservations.create.useMutation({
    onSuccess: (data) => {
      setSubmitted(true);
      toast.success("Reservation submitted! Opening WhatsApp for confirmation...");
      // Open WhatsApp link if available
      if (data.whatsappLink) {
        window.open(data.whatsappLink, "_blank");
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create reservation");
      setIsLoading(false);
    },
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setShowBranchSelector(true);
  };

  const handleBranchSelect = async (branch: Branch) => {
    setIsLoading(true);
    try {
      await createReservation.mutateAsync({
        name: form.name,
        phone: form.phone,
        branch: branch.name as "Westlands" | "Kilimani" | "Mombasa",
        date: form.date,
        time: form.time,
        guests: parseInt(form.guests),
        occasion: form.occasion || undefined,
        specialRequests: form.notes || undefined,
      });
      setSelectedBranch(branch);
      setShowBranchSelector(false);
    } catch (error) {
      console.error("Reservation error:", error);
      setIsLoading(false);
    }
  };

  const timeSlots = [
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
    "3:00 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM",
    "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM",
  ];

  const occasions = ["", "Birthday", "Anniversary", "Business Dinner", "Date Night", "Family Gathering", "Other"];

  return (
    <section
      id="reservation"
      ref={ref}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "oklch(0.10 0.015 45)" }}
    >
      {/* Background image with heavy overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      />
      <div className="absolute inset-0" style={{ background: "oklch(0.10 0.015 45 / 0.85)" }} />

      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div
            className={`transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <div className="section-label mb-4">Book Your Table</div>
            <h2
              className="section-heading text-[oklch(0.93_0.02_80)] mb-4"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              Reserve a{" "}
              <span style={{ color: "oklch(0.72 0.12 75)", fontStyle: "italic" }}>
                Table
              </span>
            </h2>
            <div className="gold-divider" style={{ margin: "0 0 1.5rem 0" }} />

            <p
              className="text-[oklch(0.75_0.02_80)] leading-relaxed mb-10"
              style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, fontSize: "1rem" }}
            >
              Secure your seat at Kenya's premier Brazilian churrascaria. We recommend booking in advance, especially for weekends and special occasions. Our team will confirm your reservation via WhatsApp within 2 hours.
            </p>

            {/* Info cards */}
            <div className="space-y-4">
              {[
                {
                  icon: Clock,
                  title: "Opening Hours",
                  detail: "Monday – Sunday: 12:00 PM – Late",
                },
                {
                  icon: Calendar,
                  title: "Advance Booking",
                  detail: "Recommended 24–48 hours for weekends",
                },
                {
                  icon: Phone,
                  title: "Contact Us",
                  detail: "+254 712 123456",
                },
                {
                  icon: Users,
                  title: "Group Bookings",
                  detail: "Private dining for groups of 10+",
                },
              ].map(({ icon: Icon, title, detail }) => (
                <div key={title} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.72 0.12 75 / 0.15)", border: "1px solid oklch(0.72 0.12 75 / 0.3)" }}
                  >
                    <Icon size={16} className="text-[oklch(0.72_0.12_75)]" />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "0.85rem", color: "oklch(0.93 0.02 80)" }}>
                      {title}
                    </div>
                    <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, fontSize: "0.85rem", color: "oklch(0.65 0.02 80)" }}>
                      {detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <button
              onClick={() => setShowBranchSelector(true)}
              disabled={isLoading}
              className="mt-8 inline-flex items-center gap-3 px-6 py-3 transition-all hover:-translate-y-0.5 disabled:opacity-50"
              style={{ background: "#25D366", color: "white", fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "0.85rem", letterSpacing: "0.05em" }}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {isLoading ? "Processing..." : "Reserve via WhatsApp"}
            </button>

            {/* Branch Selector Modal */}
            <BranchSelector
              isOpen={showBranchSelector}
              onClose={() => setShowBranchSelector(false)}
              onSelectBranch={handleBranchSelect}
              actionType="reserve"
            />
          </div>

          {/* Right: Form */}
          <div
            className={`transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            <div
              className="p-8 lg:p-10"
              style={{ background: "oklch(0.13 0.018 45)", border: "1px solid oklch(0.72 0.12 75 / 0.2)" }}
            >
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle size={48} className="mx-auto mb-4 text-[oklch(0.72_0.12_75)]" />
                  <h3
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "2rem", color: "oklch(0.93 0.02 80)", marginBottom: "0.75rem" }}
                  >
                    Reservation Requested!
                  </h3>
                  <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, color: "oklch(0.65 0.02 80)", lineHeight: 1.7 }}>
                    Thank you, <strong style={{ color: "oklch(0.72 0.12 75)" }}>{form.name}</strong>. We'll confirm your table via WhatsApp at <strong style={{ color: "oklch(0.72 0.12 75)" }}>{form.phone}</strong> within 2 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", date: "", time: "", guests: "2", occasion: "", notes: "" }); }}
                    className="btn-outline-gold mt-8"
                  >
                    Make Another Reservation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "1.6rem", color: "oklch(0.93 0.02 80)", marginBottom: "0.25rem" }}
                  >
                    Booking Details
                  </h3>
                  <div className="w-12 h-px bg-[oklch(0.72_0.12_75)] mb-6" />

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="section-label block mb-1.5">Full Name *</label>
                      <div className="relative">
                        <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[oklch(0.50_0.02_75)]" />
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          required
                          className="input-dark w-full pl-9 pr-4 py-3 text-sm"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="section-label block mb-1.5">Phone Number *</label>
                      <div className="relative">
                        <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[oklch(0.50_0.02_75)]" />
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+254 700 000 000"
                          required
                          className="input-dark w-full pl-9 pr-4 py-3 text-sm"
                        />
                      </div>
                    </div>

                    {/* Date */}
                    <div>
                      <label className="section-label block mb-1.5">Date *</label>
                      <div className="relative">
                        <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[oklch(0.50_0.02_75)]" />
                        <input
                          type="date"
                          name="date"
                          value={form.date}
                          onChange={handleChange}
                          required
                          min={new Date().toISOString().split("T")[0]}
                          className="input-dark w-full pl-9 pr-4 py-3 text-sm"
                        />
                      </div>
                    </div>

                    {/* Time */}
                    <div>
                      <label className="section-label block mb-1.5">Time *</label>
                      <select
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        required
                        className="input-dark w-full px-4 py-3 text-sm"
                      >
                        <option value="">Select time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>

                    {/* Guests */}
                    <div>
                      <label className="section-label block mb-1.5">Number of Guests *</label>
                      <select
                        name="guests"
                        value={form.guests}
                        onChange={handleChange}
                        required
                        className="input-dark w-full px-4 py-3 text-sm"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <option key={num} value={num}>{num} Guest{num > 1 ? "s" : ""}</option>
                        ))}
                      </select>
                    </div>

                    {/* Occasion */}
                    <div>
                      <label className="section-label block mb-1.5">Occasion</label>
                      <select
                        name="occasion"
                        value={form.occasion}
                        onChange={handleChange}
                        className="input-dark w-full px-4 py-3 text-sm"
                      >
                        {occasions.map((occ) => (
                          <option key={occ} value={occ}>{occ || "Select occasion"}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="section-label block mb-1.5">Special Requests</label>
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      placeholder="Any dietary restrictions or special requests?"
                      rows={3}
                      className="input-dark w-full px-4 py-3 text-sm resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-gold w-full mt-8 disabled:opacity-50"
                  >
                    {isLoading ? "Processing..." : "PROCEED TO BRANCH SELECTION"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
