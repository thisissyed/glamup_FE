import React from "react";
import { Badge } from "@/components/ui/badge";
import type { BookingStatus, PaymentStatus } from "@/types/api";

const BOOKING_STATUS_CONFIG: Record<
  BookingStatus,
  { label: string; variant: "default" | "secondary" | "rose" | "success" | "warning" | "danger" | "outline" }
> = {
  requested: { label: "Request Received", variant: "secondary" },
  awaiting_advance: { label: "Awaiting Advance", variant: "warning" },
  payment_verification: { label: "Payment Submitted", variant: "rose" },
  confirmed: { label: "Confirmed", variant: "success" },
  rejected: { label: "Declined", variant: "danger" },
  cancelled: { label: "Cancelled", variant: "danger" },
  expired: { label: "Quote Expired", variant: "outline" },
  completed: { label: "Service Completed", variant: "default" },
};

const PAYMENT_STATUS_CONFIG: Record<
  PaymentStatus,
  { label: string; variant: "default" | "secondary" | "rose" | "success" | "warning" | "danger" | "outline" }
> = {
  pending: { label: "Pending", variant: "secondary" },
  submitted: { label: "Submitted for Review", variant: "rose" },
  verified: { label: "Paid & Verified", variant: "success" },
  rejected: { label: "Payment Rejected", variant: "danger" },
  refunded: { label: "Refunded", variant: "outline" },
  partially_refunded: { label: "Partially Refunded", variant: "warning" },
};

export function StatusBadge({
  status,
  type = "booking",
  className,
}: {
  status: BookingStatus | PaymentStatus;
  type?: "booking" | "payment";
  className?: string;
}) {
  if (type === "payment") {
    const config = PAYMENT_STATUS_CONFIG[status as PaymentStatus] || {
      label: status,
      variant: "default",
    };
    return <Badge variant={config.variant} className={className}>{config.label}</Badge>;
  }

  const config = BOOKING_STATUS_CONFIG[status as BookingStatus] || {
    label: status,
    variant: "default",
  };
  return <Badge variant={config.variant} className={className}>{config.label}</Badge>;
}
