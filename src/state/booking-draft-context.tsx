import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

import type { OrderItem } from "@/state/pre-order-context";

type BookingDraft = {
  date: string;
  time: string;
  guests: number;
  tableNumber: number | null;
};

export type ConfirmedBookingView = BookingDraft & {
  status: "confirmed";
  preOrder: {
    orderItems: OrderItem[];
    notes: string;
    total: number;
    kitchenStartTime: string;
  } | null;
};

type BookingDraftContextValue = BookingDraft & {
  bookingFlowActive: boolean;
  confirmedBooking: ConfirmedBookingView | null;
  setDate: (date: string) => void;
  setTime: (time: string) => void;
  setGuests: (guests: number) => void;
  setTableNumber: (tableNumber: number | null) => void;
  startBookingFlow: () => void;
  finishBooking: (booking: ConfirmedBookingView) => void;
  clearConfirmedBooking: () => void;
  abandonBookingFlow: () => void;
};

const BookingDraftContext = createContext<BookingDraftContextValue | null>(null);

export function BookingDraftProvider({ children }: { children: ReactNode }) {
  const [date, setDate] = useState("2026-12-25");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState(2);
  const [tableNumber, setTableNumber] = useState<number | null>(null);
  const [bookingFlowActive, setBookingFlowActive] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBookingView | null>(null);

  function startBookingFlow() {
    setBookingFlowActive(true);
    setConfirmedBooking(null);
  }

  function finishBooking(booking: ConfirmedBookingView) {
    setConfirmedBooking(booking);
    setBookingFlowActive(false);
  }

  function clearConfirmedBooking() {
    setConfirmedBooking(null);
  }

  function abandonBookingFlow() {
    setBookingFlowActive(false);
    setTableNumber(null);
    setConfirmedBooking(null);
  }

  const value = useMemo(
    () => ({
      date,
      time,
      guests,
      tableNumber,
      bookingFlowActive,
      confirmedBooking,
      setDate,
      setTime,
      setGuests,
      setTableNumber,
      startBookingFlow,
      finishBooking,
      clearConfirmedBooking,
      abandonBookingFlow,
    }),
    [date, time, guests, tableNumber, bookingFlowActive, confirmedBooking],
  );

  return <BookingDraftContext.Provider value={value}>{children}</BookingDraftContext.Provider>;
}

export function useBookingDraft() {
  const value = useContext(BookingDraftContext);
  if (!value) throw new Error("useBookingDraft must be used inside BookingDraftProvider");
  return value;
}
