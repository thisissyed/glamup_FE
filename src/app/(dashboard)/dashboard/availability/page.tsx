"use client";

import React, { useState } from "react";
import { Clock, Calendar, Plus, Trash2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField, FormLabel } from "@/components/forms/form-field";

const DAYS_OF_WEEK = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function AvailabilityPage() {
  const [weeklySchedule, setWeeklySchedule] = useState({
    Monday: { enabled: true, start: "07:00", end: "20:00" },
    Tuesday: { enabled: true, start: "07:00", end: "20:00" },
    Wednesday: { enabled: true, start: "07:00", end: "20:00" },
    Thursday: { enabled: true, start: "07:00", end: "20:00" },
    Friday: { enabled: true, start: "06:00", end: "22:00" },
    Saturday: { enabled: true, start: "05:00", end: "22:00" },
    Sunday: { enabled: true, start: "05:00", end: "22:00" },
  });

  const [blockedDates, setBlockedDates] = useState<
    { id: string; date: string; reason: string }[]
  >([
    { id: "b-1", date: "2026-12-25", reason: "Christmas Festival — Fully Booked" },
    { id: "b-2", date: "2026-12-31", reason: "New Year's Eve Outstation Event" },
  ]);

  const [newBlockDate, setNewBlockDate] = useState("");
  const [newBlockReason, setNewBlockReason] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(false);

  const addBlockedDate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlockDate) return;
    setBlockedDates([
      ...blockedDates,
      {
        id: `b-${Date.now()}`,
        date: newBlockDate,
        reason: newBlockReason || "Unavailable",
      },
    ]);
    setNewBlockDate("");
    setNewBlockReason("");
  };

  const removeBlockedDate = (id: string) => {
    setBlockedDates(blockedDates.filter((b) => b.id !== id));
  };

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-rose-deep)]">
            Calendar & Rules
          </span>
          <h1 className="font-serif text-3xl font-bold text-[var(--color-ink)]">
            Availability & Working Hours
          </h1>
          <p className="text-xs sm:text-sm text-[var(--color-muted)] mt-1">
            Configure default travel working hours and manage blocked blackout dates.
          </p>
        </div>

        <Button variant="primary" onClick={handleSave} className="gap-2 shadow-sm">
          Save Operating Schedule
        </Button>
      </div>

      {saveSuccess && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 flex items-center gap-2 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>Availability schedule updated successfully!</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Hours Card */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-2 border-b border-[var(--color-line)] pb-4">
            <Clock className="h-5 w-5 text-[var(--color-rose)]" />
            <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
              Weekly Operating Windows
            </h2>
          </div>

          <div className="space-y-4">
            {DAYS_OF_WEEK.map((day) => {
              const config = weeklySchedule[day as keyof typeof weeklySchedule];

              return (
                <div
                  key={day}
                  className="flex items-center justify-between py-2 border-b border-[var(--color-line)] last:border-b-0 text-xs sm:text-sm"
                >
                  <div className="w-28 font-medium text-[var(--color-ink)]">
                    {day}
                  </div>

                  <div className="flex items-center gap-2">
                    <Input
                      type="time"
                      value={config.start}
                      onChange={(e) =>
                        setWeeklySchedule({
                          ...weeklySchedule,
                          [day]: { ...config, start: e.target.value },
                        })
                      }
                      className="w-28 text-xs"
                    />
                    <span className="text-[var(--color-muted)]">to</span>
                    <Input
                      type="time"
                      value={config.end}
                      onChange={(e) =>
                        setWeeklySchedule({
                          ...weeklySchedule,
                          [day]: { ...config, end: e.target.value },
                        })
                      }
                      className="w-28 text-xs"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Blocked Dates Card */}
        <div className="rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-2 border-b border-[var(--color-line)] pb-4">
            <Calendar className="h-5 w-5 text-[var(--color-rose)]" />
            <h2 className="font-serif text-xl font-bold text-[var(--color-ink)]">
              Blackout & Blocked Dates
            </h2>
          </div>

          <form onSubmit={addBlockedDate} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <FormField>
                <FormLabel>Block Date</FormLabel>
                <Input
                  type="date"
                  value={newBlockDate}
                  onChange={(e) => setNewBlockDate(e.target.value)}
                  required
                />
              </FormField>

              <FormField>
                <FormLabel>Reason</FormLabel>
                <Input
                  placeholder="e.g. Vacation or Outstation Wedding"
                  value={newBlockReason}
                  onChange={(e) => setNewBlockReason(e.target.value)}
                />
              </FormField>
            </div>

            <Button type="submit" variant="outline" size="sm" className="w-full gap-1.5 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Add Blocked Date
            </Button>
          </form>

          {/* Blocked List */}
          <div className="space-y-2 pt-2">
            {blockedDates.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 rounded-xl border border-[var(--color-line)] bg-[var(--color-cream)]/50 text-xs"
              >
                <div>
                  <span className="font-semibold text-[var(--color-ink)] block">
                    {item.date}
                  </span>
                  <span className="text-[var(--color-muted)]">{item.reason}</span>
                </div>

                <button
                  type="button"
                  onClick={() => removeBlockedDate(item.id)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                  aria-label="Remove blocked date"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
