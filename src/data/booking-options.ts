export type MockTable = {
  number: number;
  seats: number;
};

export const mockTables: MockTable[] = [
  { number: 1, seats: 4 },
  { number: 2, seats: 2 },
  { number: 3, seats: 4 },
  { number: 4, seats: 6 },
  { number: 5, seats: 2 },
  { number: 6, seats: 4 },
];

export const floorPlanRows = [[1, 2, 3], [4, 5, 6]] as const;

export const sampleBookingDate = "2026-12-25";

export const timeSlots = Array.from({ length: 24 }, (_, index) => {
  const totalMinutes = 11 * 60 + index * 30;
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
});

const busyTablesByTime: Record<string, number[]> = {
  "19:00": [2, 5],
  "19:30": [1, 3, 4, 6],
};

export function isValidBookingDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function isTableFree(tableNumber: number, date: string, time: string): boolean {
  if (date !== sampleBookingDate) return true;
  return !(busyTablesByTime[time] ?? []).includes(tableNumber);
}

export function findFreeTable(date: string, time: string, guests: number): MockTable | undefined {
  return mockTables.find((table) => table.seats >= guests && isTableFree(table.number, date, time));
}

export function findNextFreeTime(date: string, time: string, guests: number): string | undefined {
  const currentIndex = timeSlots.indexOf(time);
  const laterSlots = currentIndex < 0 ? timeSlots : timeSlots.slice(currentIndex + 1);
  return laterSlots.find((slot) => findFreeTable(date, slot, guests) !== undefined);
}
