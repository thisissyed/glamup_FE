"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface BookingDrawerContextType {
  isOpen: boolean;
  selectedServiceId: string | null;
  openDrawer: (serviceId?: string) => void;
  closeDrawer: () => void;
  setSelectedServiceId: (serviceId: string | null) => void;
}

const BookingDrawerContext = createContext<BookingDrawerContextType | undefined>(
  undefined
);

export function BookingDrawerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(
    null
  );

  const openDrawer = useCallback((serviceId?: string) => {
    if (serviceId) {
      setSelectedServiceId(serviceId);
    }
    setIsOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <BookingDrawerContext.Provider
      value={{
        isOpen,
        selectedServiceId,
        openDrawer,
        closeDrawer,
        setSelectedServiceId,
      }}
    >
      {children}
    </BookingDrawerContext.Provider>
  );
}

export function useBookingDrawer() {
  const context = useContext(BookingDrawerContext);
  if (!context) {
    throw new Error(
      "useBookingDrawer must be used within a BookingDrawerProvider"
    );
  }
  return context;
}
