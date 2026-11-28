"use client";

import React, { useState } from "react";
import { getAvailableSlotsForDate, isDateDisabled, TimeSlot } from "@/lib/availability";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface BookingCalendarProps {
  selectedDate: string;
  selectedSlot: string;
  onSelectDate: (dateStr: string) => void;
  onSelectSlot: (slotTime: string) => void;
}

export function BookingCalendar({
  selectedDate,
  selectedSlot,
  onSelectDate,
  onSelectSlot,
}: BookingCalendarProps) {
  // Current month viewing state (Client-side only)
  const [currentMonth, setCurrentMonth] = useState(() => new Date());

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  // First day of current month
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  // Days in current month
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  // Generate calendar day cells
  const daysArray: (number | null)[] = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    daysArray.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    daysArray.push(d);
  }

  // Available slots for selected date
  const availableSlots: TimeSlot[] = selectedDate
    ? getAvailableSlotsForDate(selectedDate)
    : [];

  return (
    <div className="space-y-6">
      {/* Calendar Header with Navigation */}
      <div className="flex items-center justify-between pb-3 border-b border-[var(--color-hairline)]">
        <h4 className="font-serif text-xl font-normal text-[var(--color-maroon)]">
          {monthNames[month]} {year}
        </h4>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="p-1.5 rounded-full hover:bg-[var(--color-sand)] text-[var(--color-maroon)] transition-colors cursor-pointer"
            aria-label="Previous month"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-1.5 rounded-full hover:bg-[var(--color-sand)] text-[var(--color-maroon)] transition-colors cursor-pointer"
            aria-label="Next month"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Weekday Labels */}
      <div className="grid grid-cols-7 gap-1 text-center font-sans text-[11px] uppercase tracking-wider text-[var(--color-maroon)]/50 font-medium">
        <span>Su</span>
        <span>Mo</span>
        <span>Tu</span>
        <span>We</span>
        <span>Th</span>
        <span>Fr</span>
        <span>Sa</span>
      </div>

      {/* Day Grid */}
      <div className="grid grid-cols-7 gap-1 text-center font-sans text-xs">
        {daysArray.map((dayNum, idx) => {
          if (dayNum === null) {
            return <div key={`empty-${idx}`} className="h-9 w-full" />;
          }

          // Format date strictly in local calendar YYYY-MM-DD
          const cellDateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(
            dayNum
          ).padStart(2, "0")}`;

          const disabled = isDateDisabled(year, month, dayNum);
          const isSelected = selectedDate === cellDateStr;

          return (
            <button
              key={`day-${dayNum}`}
              type="button"
              disabled={disabled}
              onClick={() => onSelectDate(cellDateStr)}
              className={`h-9 w-full rounded-full flex items-center justify-center transition-all cursor-pointer select-none active:scale-95 ${
                isSelected
                  ? "bg-[var(--color-maroon)] text-[var(--color-alabaster)] font-medium shadow-[var(--shadow-glow-sm)]"
                  : disabled
                  ? "text-[var(--color-maroon)]/20 cursor-not-allowed line-through"
                  : "text-[var(--color-maroon)] hover:bg-[var(--color-sand)] font-light"
              }`}
            >
              {dayNum}
            </button>
          );
        })}
      </div>

      {/* Time Slots Section (shown when a date is selected) */}
      {selectedDate && (
        <div className="pt-6 border-t border-[var(--color-hairline)] space-y-3">
          <div className="flex items-center justify-between">
            <p className="font-sans text-xs uppercase tracking-wider text-[var(--color-terracotta)] font-semibold">
              Available Atelier Timeslots
            </p>
            <span className="text-[11px] font-sans text-[var(--color-maroon)]/60">
              {selectedDate}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
            {availableSlots.length > 0 ? (
              availableSlots.map((slot) => {
                const isSlotSelected = selectedSlot === slot.time;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={!slot.isAvailable}
                    onClick={() => onSelectSlot(slot.time)}
                    className={`p-2.5 sm:p-3 rounded-xl border text-left transition-all cursor-pointer select-none active:scale-[0.98] ${
                      isSlotSelected
                        ? "border-[var(--color-maroon)] bg-[var(--color-maroon)] text-[var(--color-alabaster)] shadow-[var(--shadow-glow-sm)]"
                        : slot.isAvailable
                        ? "border-[var(--color-hairline)] bg-[var(--color-sand)]/50 text-[var(--color-maroon)] hover:border-[var(--color-maroon)]/50"
                        : "border-[var(--color-hairline-light)] bg-transparent text-[var(--color-maroon)]/30 cursor-not-allowed opacity-50"
                    }`}
                  >
                    <p className="font-sans text-xs font-medium">{slot.time}</p>
                    <p
                      className={`text-[9px] sm:text-[10px] ${
                        isSlotSelected
                          ? "text-[var(--color-sand)]"
                          : "text-[var(--color-maroon)]/60"
                      }`}
                    >
                      {slot.isAvailable ? slot.label : "Unavailable"}
                    </p>
                  </button>
                );
              })
            ) : (
              <p className="text-xs text-[var(--color-maroon)]/60 col-span-2 sm:col-span-3">
                No slots available on this date. Please select another day.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
