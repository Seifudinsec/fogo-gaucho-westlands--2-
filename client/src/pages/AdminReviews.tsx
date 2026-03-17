/*
   AdminReviews — Review Moderation Dashboard
   Admin panel for approving/rejecting customer reviews
   ============================================================ */
import { useState, useEffect } from "react";
import { Star, Trash2, CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";

type Review = {
  id: number;
  name: string;
  branch: string;
  rating: number;
  title: string;
  comment: string;
  createdAt: Date;
  approved: boolean;
};

export default function AdminReviews() {
  const { user, isAuthenticated } = useAuth();
  const [filter, setFilter] = useState<"all" | "pending" | "approved">("all");
  const [isLoading, setIsLoading] = useState(false);

  // Fetch reviews
  const { data: reviews = [] } = trpc.reviews.list.useQuery();

  // Check if user is admin
  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "oklch(0.10 0.015 45)" }}>
        <div className="text-center">
          <h1 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "2rem", color: "oklch(0.93 0.02 80)", marginBottom: "1rem" }}>
            Access Denied
          </h1>
          <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", color: "oklch(0.65 0.02 80)" }}>
            You must be an admin to access this page.
          </p>
        </div>
      </div>
    );
  }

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

  const filteredReviews = reviews.filter((review: any) => {
    if (filter === "pending") return !review.approved;
    if (filter === "approved") return review.approved;
    return true;
  });

  return (
    <div className="min-h-screen" style={{ background: "oklch(0.10 0.015 45)" }}>
      <div className="container mx-auto px-6 lg:px-12 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "2.5rem", color: "oklch(0.93 0.02 80)", marginBottom: "0.5rem" }}
          >
            Review Moderation
          </h1>
          <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", color: "oklch(0.65 0.02 80)" }}>
            Manage and approve customer reviews
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-4 mb-8">
          {(["all", "pending", "approved"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 rounded transition-all capitalize ${
                filter === tab
                  ? "bg-[oklch(0.72_0.12_75)] text-black"
                  : "bg-[oklch(0.13_0.018_45)] text-[oklch(0.75_0.02_80)] border border-[oklch(0.72_0.12_75_/_0.2)]"
              }`}
            >
              {tab === "all" ? `All (${reviews.length})` : `${tab === "pending" ? "Pending" : "Approved"} (${filteredReviews.length})`}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="space-y-4">
          {filteredReviews.length === 0 ? (
            <div className="text-center py-12">
              <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", color: "oklch(0.65 0.02 80)" }}>
                No reviews to display
              </p>
            </div>
          ) : (
            filteredReviews.map((review: any) => (
              <div
                key={review.id}
                className="p-6 transition-all"
                style={{ background: "oklch(0.13 0.018 45)", border: `1px solid ${review.approved ? "oklch(0.72 0.12 75 / 0.3)" : "oklch(0.72 0.12 75 / 0.5)"}` }}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3
                        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: "1.2rem", color: "oklch(0.93 0.02 80)" }}
                      >
                        {review.title}
                      </h3>
                      {review.approved && (
                        <span className="px-2 py-1 rounded text-xs bg-green-500/20 text-green-400">
                          Approved
                        </span>
                      )}
                    </div>
                    <p style={{ fontFamily: "'Raleway', sans-serif", fontSize: "0.85rem", color: "oklch(0.65 0.02 80)" }}>
                      {review.name} • {review.branch}
                    </p>
                  </div>
                  {renderStars(review.rating)}
                </div>

                <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: 300, color: "oklch(0.75 0.02 80)", lineHeight: 1.6, marginBottom: "1rem" }}>
                  {review.comment}
                </p>

                {!review.approved && (
                  <div className="flex gap-2">
                    <button
                      className="flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 transition-all"
                      disabled={isLoading}
                    >
                      <CheckCircle size={16} />
                      Approve
                    </button>
                    <button
                      className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-all"
                      disabled={isLoading}
                    >
                      <XCircle size={16} />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
