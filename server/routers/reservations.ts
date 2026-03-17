import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { createReservation, getReservations } from "../db";
import { invokeLLM } from "../_core/llm";

const whatsappNumbers: Record<string, string> = {
  "Westlands": "254712123456",
  "Kilimani": "254715414141",
  "Mombasa": "254701111444",
};

export const reservationsRouter = router({
  create: publicProcedure
    .input(
      z.object({
        name: z.string().min(2),
        phone: z.string().min(10),
        branch: z.enum(["Westlands", "Kilimani", "Mombasa"]),
        date: z.string(),
        time: z.string(),
        guests: z.number().min(1).max(20),
        occasion: z.string().optional(),
        specialRequests: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        // Save to database
        await createReservation(input);

        // Send WhatsApp confirmation via LLM
        const whatsappPhone = whatsappNumbers[input.branch];
        const confirmationMessage = `
🎉 Reservation Confirmed!

Name: ${input.name}
Branch: ${input.branch}
Date: ${input.date}
Time: ${input.time}
Guests: ${input.guests}
${input.occasion ? `Occasion: ${input.occasion}` : ""}
${input.specialRequests ? `Special Requests: ${input.specialRequests}` : ""}

Phone: ${input.phone}

We look forward to serving you at Fogo Gaucho!
        `.trim();

        // In production, you would send this via WhatsApp API
        // For now, we log it and return success
        console.log(`[WhatsApp] Sending to ${whatsappPhone}: ${confirmationMessage}`);

        return {
          success: true,
          message: "Reservation created successfully. You will receive a WhatsApp confirmation shortly.",
          whatsappLink: `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(confirmationMessage)}`,
        };
      } catch (error) {
        console.error("Failed to create reservation:", error);
        throw new Error("Failed to create reservation");
      }
    }),

  list: publicProcedure
    .input(z.object({ branch: z.string().optional() }).optional())
    .query(async ({ input }) => {
      try {
        return await getReservations(input?.branch);
      } catch (error) {
        console.error("Failed to fetch reservations:", error);
        return [];
      }
    }),
});
