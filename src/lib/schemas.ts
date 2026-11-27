import { z } from "zod";

export const bookingDrawerSchema = z.object({
  serviceId: z.string().min(1, "Please select an artistry service"),
  eventDate: z
    .string()
    .min(10, "Please select an appointment date")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  timeSlot: z.string().min(1, "Please select a preferred timeslot"),
  clientName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name cannot exceed 100 characters"),
  clientEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address (e.g. name@example.com)"),
  clientPhone: z
    .string()
    .trim()
    .regex(
      /^(\+91|91)?[6-9]\d{9}$|^\+[1-9]\d{6,14}$/,
      "Please enter a valid 10-digit mobile number or phone number with country code"
    ),
  eventLocation: z
    .string()
    .trim()
    .min(5, "Event address must be at least 5 characters (e.g. Hotel / Area / City)")
    .max(255, "Event address cannot exceed 255 characters"),
  notes: z
    .string()
    .trim()
    .max(1000, "Notes cannot exceed 1000 characters")
    .optional(),
  website: z.string().max(0, "Anti-spam validation failed").optional(), // Honeypot
});

export type BookingDrawerFormData = z.infer<typeof bookingDrawerSchema>;

export interface BookingActionResult {
  success: boolean;
  message?: string;
  bookingId?: string;
  errors?: Record<string, string[]>;
}
