import React, { Suspense } from "react";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-cream)] text-[var(--color-ink)] selection:bg-[var(--color-sand)] selection:text-[var(--color-rose-deep)]">
      <Suspense fallback={<div className="h-20 w-full border-b border-[var(--color-line)] bg-[var(--color-cream)]" />}>
        <Header />
      </Suspense>
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}
