import React from "react";
import { EditorialNav } from "@/components/navigation/EditorialNav";
import { BookingDrawer } from "@/components/booking/BookingDrawer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-alabaster)] text-[var(--color-maroon)] selection:bg-[var(--color-sand)] selection:text-[var(--color-maroon)]">
      <EditorialNav />
      <main className="flex-1 w-full">{children}</main>
      <BookingDrawer />
    </div>
  );
}
