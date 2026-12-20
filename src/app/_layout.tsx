import { Stack } from "expo-router";
import { useEffect } from "react";

import { PreOrderProvider } from "@/state/pre-order-context";
import { AuthProvider } from "@/state/auth-context";
import { BookingDraftProvider } from "@/state/booking-draft-context";
import { useBookingDraft } from "@/state/booking-draft-context";
import { usePreOrder } from "@/state/pre-order-context";
import { useSegments } from "expo-router";

export default function RootLayout() {
  return (
    <AuthProvider>
      <PreOrderProvider>
        <BookingDraftProvider>
          <BookingFlowGuard />
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="(auth)" />
          </Stack>
        </BookingDraftProvider>
      </PreOrderProvider>
    </AuthProvider>
  );
}

function BookingFlowGuard() {
  const segments = useSegments();
  const { bookingFlowActive, abandonBookingFlow } = useBookingDraft();
  const { clearPreOrder } = usePreOrder();
  const isBookingFlowRoute = segments.some((segment) =>
    ["bookings", "booking-confirmation", "(auth)"].includes(segment),
  );

  useEffect(() => {
    if (bookingFlowActive && !isBookingFlowRoute) {
      clearPreOrder();
      abandonBookingFlow();
    }
  }, [abandonBookingFlow, bookingFlowActive, clearPreOrder, isBookingFlowRoute]);

  return null;
}
