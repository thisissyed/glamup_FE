import React, { Suspense } from "react";
import { BookingDossierContent } from "./booking-dossier-content";

async function BookingDossierResolver({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  const { bookingId } = await params;
  return <BookingDossierContent bookingId={bookingId} />;
}

export default function BookingDossierPage({
  params,
}: {
  params: Promise<{ bookingId: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-[var(--color-muted)]">
          Loading booking dossier...
        </div>
      }
    >
      <BookingDossierResolver params={params} />
    </Suspense>
  );
}
