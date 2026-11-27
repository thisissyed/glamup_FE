export interface TimeSlot {
  id: string;
  label: string;
  time: string;
  isAvailable: boolean;
}

export function getAvailableSlotsForDate(dateStr: string): TimeSlot[] {
  if (!dateStr) return [];

  const parts = dateStr.split("-");
  if (parts.length !== 3) return [];

  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const dayNum = parseInt(parts[2], 10);

  const date = new Date(year, month, dayNum);
  const dayOfWeek = date.getDay();

  // If Sunday (0), completely blocked
  if (dayOfWeek === 0) {
    return [];
  }

  const now = new Date();
  const isToday =
    now.getFullYear() === year &&
    now.getMonth() === month &&
    now.getDate() === dayNum;

  const currentTotalMinutes = now.getHours() * 60 + now.getMinutes();

  const slots = [
    {
      id: "slot-morning",
      label: "Morning Artistry",
      time: "09:00 AM",
      totalMinutes: 9 * 60,
      isAvailable: dayNum % 3 !== 0,
    },
    {
      id: "slot-afternoon",
      label: "Midday Radiance",
      time: "01:30 PM",
      totalMinutes: 13 * 60 + 30,
      isAvailable: true,
    },
    {
      id: "slot-evening",
      label: "Evening Soirée",
      time: "05:00 PM",
      totalMinutes: 17 * 60,
      isAvailable: dayNum % 2 !== 0,
    },
  ];

  return slots.map((s) => ({
    id: s.id,
    label: s.label,
    time: s.time,
    // If today, the slot must be at least 30 minutes in the future
    isAvailable: isToday
      ? s.totalMinutes > currentTotalMinutes + 30 && s.isAvailable
      : s.isAvailable,
  }));
}

export function isDateDisabled(year: number, month: number, dayNum: number): boolean {
  // Cell date set to end of day in local time
  const cellDate = new Date(year, month, dayNum, 23, 59, 59, 999);
  const now = new Date();

  // Disable past dates
  if (cellDate < now) {
    return true;
  }

  // Disable Sundays
  const dayOfWeek = new Date(year, month, dayNum).getDay();
  if (dayOfWeek === 0) {
    return true;
  }

  return false;
}
