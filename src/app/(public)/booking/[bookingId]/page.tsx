import React, { Suspense } from "react";
import { BookingDetailContent } from "./booking-detail-content";

async function BookingDetailResolver({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = await params;
  return <BookingDetailContent bookingId={bookingId} />;
}

export default function BookingDetailPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-[var(--color-muted)]">
          Loading booking details...
        </div>
      }
    >
      <BookingDetailResolver params={params} />
    </Suspense>
  );
}
