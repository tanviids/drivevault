import { z } from "zod";
export const bookingRequestSchema = z.object({
  vehicleId: z.string().min(1), pickup: z.string().min(1), dropoff: z.string().min(1),
  start: z.string().datetime(), end: z.string().datetime(), name: z.string().trim().min(2).max(120),
  email: z.string().email().max(254), phone: z.string().trim().min(8).max(30)
}).refine(v => new Date(v.end) > new Date(v.start), { path: ["end"], message: "Return must be after pickup." });
