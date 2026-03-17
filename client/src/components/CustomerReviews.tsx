/*
   CustomerReviews — Ember & Velvet Design
   Customer review submission form and display section
   ============================================================ */
import { useState, useEffect, useRef } from "react";
import { Star, Trash2, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";

export default function CustomerReviews() {
  const [visible, setVisible] = useState(false);
  const [sessionId] = useState(() => `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    branch: "Westlands" as "Westlands" | "Kilimani" | "Mombasa",
    rating: 5,
    title: "",
    comment: "",
  });
  const ref = useRef<HTMLDivElement>(null);

  // Fetch reviews
  const { data: reviews = [] } = trpc.reviews.list.useQuery();
  const { data: userReviews = [] } = trpc.reviews.getBySession.useQuery({ sessionId });

  // Create review mutation
  const createReview = trpc.reviews.create.useMutation({
    onSuccess: () => {
      toast.success("Review submitted successfully!");
      setForm({ name: "", branch: "Westlands", rating: 5, title: "", comment: "" });
      setShowForm(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to submit review");
    },
  });

  // Delete review mutation
  const deleteReview = trpc.reviews.delete.useMutation({
    onSuccess: () => {
      toast.success("Review deleted successfully");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete review");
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.title || !form.comment) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    try {
      await createReview.mutateAsync({
        name: form.name,
        branch: form.branch,
        rating: form.rating,
        title: form.title,
        comment: form.comment,
        sessionId,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Are you sure you want to delete this review?")) {
      await deleteReview.mutateAsync({ id, sessionId });
    }
  };

  const renderStars = (rating: number) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={16}
          className={star <= rating ? "fill-[oklch(0.72_0.12_75)]" : "text-[oklch(0.50_0.02_75)]"}
        />
      ))}
    </div>
  );

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : "0";

  return (
    <section
      id="customer-reviews"
      ref={ref}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "oklch(0.10 0.015 45)" }}
    >
      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="section-label mb-4">Share Your Experience</div>
          <h2
            className="section-heading text-[oklch(0.93_0.02_80)] mb-4"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
          >
            Customer{" "}
            <span style={{ color: "oklch(0.72 0.12 75)", fontStyle: "italic" }}>
              Reviews
            </span>
          </h2>
          <div className="gold-divider mx-auto" style={{ margin: "0 auto 1.5rem" }} />
        </div>

        {/* Stats */}
        <div className={`grid md:grid-cols-3 gap-8 mb-16 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="text-center">
            <div
              className="text-5xl font-bold mb-2"
              style={{ color: "oklch(0.72 0.12 75)", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {averageRating}
            </div>
            <div className="flex justify-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={i < Math.floor(parseFloat(averageRating)) ? "fill-[oklch(0.72_0.12_75)]" : ""}
                  style={{ color: "oklch(0.72 0.12 75)" }}
                />
              ))}
            </div>
            <p style={{ color: "oklch(0.65 0.02 80)", fontFamily: "'Source Serif 4', Georgia, serif" }}>
              Based on {reviews.length} reviews
            </p>
          </div>

          <div className="text-center">
            <div
              className="text-4xl font-bold mb-2"
              style={{ color: "oklch(0.72 0.12 75)", fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {reviews.filter((r) => r.rating === 5).length}
            </div>
            <p style={{ color: "oklch(0.65 0.02 80)", fontFamily: "'Source Serif 4', Georgia, serif" }}>
              5-Star Reviews
            </p>
          </div>

          <div className="text-center">
            <button
              onClick={() => setShowForm(!showForm)}
              className="btn-gold w-full"
              style={{ margin: 0 }}
            >
              Write a Review
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left: Write Review */}
          <div
            className={`transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            {showForm && (
              <div
                className="p-8 sticky top-24"
                style={{ background: "oklch(0.13 0.018 45)", border: "1px solid oklch(0.72 0.12 75 / 0.2)" }}
              >
                {submitted && (
                  <div className="text-center mb-6">
                    <CheckCircle size={40} className="mx-auto mb-3 text-[oklch(0.72_0.12_75)]" />
                    <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", color: "oklch(0.72 0.12 75)" }}>
                      Thank you for your review!
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "1.3rem", color: "oklch(0.93 0.02 80)" }}
                  >
                    Your Review
                  </h3>

                  {/* Name */}
                  <div>
                    <label className="section-label block mb-1.5 text-xs">Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="input-dark w-full px-3 py-2 text-sm"
                    />
                  </div>

                  {/* Branch */}
                  <div>
                    <label className="section-label block mb-1.5 text-xs">Branch *</label>
                    <select
                      value={form.branch}
                      onChange={(e) => setForm({ ...form, branch: e.target.value as any })}
                      className="input-dark w-full px-3 py-2 text-sm"
                    >
                      <option value="Westlands">Westlands</option>
                      <option value="Kilimani">Kilimani</option>
                      <option value="Mombasa">Mombasa</option>
                    </select>
                  </div>

                  {/* Rating */}
                  <div>
                    <label className="section-label block mb-2 text-xs">Rating *</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setForm({ ...form, rating: star })}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            size={24}
                            className={star <= form.rating ? "fill-[oklch(0.72_0.12_75)] text-[oklch(0.72_0.12_75)]" : "text-[oklch(0.50_0.02_75)]"}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Title */}
                  <div>
                    <label className="section-label block mb-1.5 text-xs">Review Title *</label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="e.g., Exceptional Dining Experience"
                      className="input-dark w-full px-3 py-2 text-sm"
                    />
                  </div>

                  {/* Comment */}
                  <div>
                    <label className="section-label block mb-1.5 text-xs">Review *</label>
                    <textarea
                      value={form.comment}
                      onChange={(e) => setForm({ ...form, comment: e.target.value })}
                      placeholder="Share your experience..."
                      rows={4}
                      className="input-dark w-full px-3 py-2 text-sm resize-none"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="btn-gold flex-1 text-sm disabled:opacity-50"
                    >
                      {isLoading ? "Submitting..." : "SUBMIT"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="btn-outline-gold flex-1 text-sm"
                    >
                      CANCEL
                    </button>
                  </div>
                </form>

                {/* User's Reviews */}
                {userReviews.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-[oklch(0.72_0.12_75_/_0.2)]">
                    <p className="section-label mb-3 text-xs">Your Reviews</p>
                    {userReviews.map((review) => (
                      <div key={review.id} className="mb-3 p-3" style={{ background: "oklch(0.12 0.015 45)" }}>
                        <div className="flex justify-between items-start gap-2 mb-1">
                          <div className="flex-1 min-w-0">
                            <p style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 600, fontSize: "0.75rem", color: "oklch(0.93 0.02 80)" }}>
                              {review.title}
                            </p>
                            {renderStars(review.rating)}
                          </div>
                          <button
                            onClick={() => handleDelete(review.id)}
                            className="text-[oklch(0.72_0.12_75)] hover:text-red-400 transition-colors flex-shrink-0"
                            title="Delete review"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Reviews List */}
          <div
            className={`lg:col-span-2 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            <div className="space-y-4">
              {reviews.length === 0 ? (
                <div className="text-center py-12">
                  <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", color: "oklch(0.65 0.02 80)" }}>
                    No reviews yet. Be the first to share your experience!
                  </p>
                </div>
              ) : (
                reviews.map((review) => (
                  <div
                    key={review.id}
                    className="p-6 transition-all hover:shadow-lg"
                    style={{ background: "oklch(0.13 0.018 45)", border: "1px solid oklch(0.72 0.12 75 / 0.2)" }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4
                          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "1.1rem", color: "oklch(0.93 0.02 80)" }}
                        >
                          {review.title}
                        </h4>
                        <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.8rem", color: "oklch(0.65 0.02 80)" }}>
                          {review.name} • {review.branch}
                        </p>
                      </div>
                      {renderStars(review.rating)}
                    </div>
                    <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, color: "oklch(0.75 0.02 80)", lineHeight: 1.6 }}>
                      {review.comment}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
