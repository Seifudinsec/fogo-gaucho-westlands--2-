import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import { createReview, getReviews, getReviewsBySessionId, deleteReview } from "../db";

export const reviewsRouter = router({
  create: publicProcedure
    .input(
      z.object({
        name: z.string().min(2),
        branch: z.enum(["Westlands", "Kilimani", "Mombasa"]),
        rating: z.number().min(1).max(5),
        title: z.string().min(5),
        comment: z.string().min(10),
        sessionId: z.string(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        await createReview(input);
        return {
          success: true,
          message: "Review submitted successfully! Thank you for your feedback.",
        };
      } catch (error) {
        console.error("Failed to create review:", error);
        throw new Error("Failed to submit review");
      }
    }),

  list: publicProcedure
    .input(z.object({ branch: z.string().optional() }).optional())
    .query(async ({ input }) => {
      try {
        return await getReviews(input?.branch);
      } catch (error) {
        console.error("Failed to fetch reviews:", error);
        return [];
      }
    }),

  getBySession: publicProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input }) => {
      try {
        return await getReviewsBySessionId(input.sessionId);
      } catch (error) {
        console.error("Failed to fetch user reviews:", error);
        return [];
      }
    }),

  delete: publicProcedure
    .input(z.object({ id: z.number(), sessionId: z.string() }))
    .mutation(async ({ input }) => {
      try {
        await deleteReview(input.id, input.sessionId);
        return {
          success: true,
          message: "Review deleted successfully.",
        };
      } catch (error) {
        console.error("Failed to delete review:", error);
        throw new Error("Failed to delete review");
      }
    }),
});
