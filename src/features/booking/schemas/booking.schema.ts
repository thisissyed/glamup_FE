import { z } from "zod";

// Phone number regex: E.164 compatible or standard 10-15 digits
const phoneRegex = /^\+?[0-9]{10,15}$/;

export const createBookingSchema = z.object({
  serviceId: z.string().min(1, "Please select an artistry service"),
  eventDate: z.string().min(1, "Please select an event date"),
  preferredStartTime: z.string().min(1, "Please select your preferred start time"),
  peopleCount: z.coerce
    .number()
    .int()
    .min(1, "At least 1 person is required")
    .max(25, "For groups larger than 25, please contact us directly"),
  eventAddress: z
    .string()
    .min(8, "Please provide complete venue address (hotel, banquet hall, or residence)")
    .max(500, "Address is too long"),
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name is too long"),
  phone: z
    .string()
    .regex(phoneRegex, "Please enter a valid phone number (10-15 digits)"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .optional()
    .or(z.literal("")),
  customerNotes: z
    .string()
    .max(1000, "Notes cannot exceed 1000 characters")
    .optional()
    .or(z.literal("")),
});

export type CreateBookingFormData = z.infer<typeof createBookingSchema>;

export const bookingAccessSchema = z.object({
  reference: z
    .string()
    .min(3, "Please enter your booking reference (e.g. GLAM-XXXX)"),
  phone: z
    .string()
    .regex(phoneRegex, "Please enter the phone number used when booking"),
});

export type BookingAccessFormData = z.infer<typeof bookingAccessSchema>;

export const paymentClaimSchema = z.object({
  transactionReference: z
    .string()
    .min(6, "Please enter the 12-digit UPI UTR or bank transaction reference")
    .max(64, "Transaction reference is too long"),
  claimedAmount: z.coerce
    .number()
    .positive("Claimed amount must be greater than zero"),
  paymentMethod: z.enum(["upi", "bank_transfer", "cash", "other"], {
    message: "Please select a payment method",
  }),
  notes: z
    .string()
    .max(500, "Notes cannot exceed 500 characters")
    .optional()
    .or(z.literal("")),
});

export type PaymentClaimFormData = z.infer<typeof paymentClaimSchema>;
