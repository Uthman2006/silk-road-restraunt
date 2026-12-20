import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { formatPrice } from "@/data/menu-items";
import { mockTables } from "@/data/booking-options";
import { useAuth } from "@/state/auth-context";
import { useBookingDraft } from "@/state/booking-draft-context";
import { usePreOrder } from "@/state/pre-order-context";

function getKitchenStartTime(date: string, time: string, prepMinutes: number) {
  const bookingTime = new Date(`${date}T${time}:00`);
  bookingTime.setMinutes(bookingTime.getMinutes() - prepMinutes);
  const hours = String(bookingTime.getHours()).padStart(2, "0");
  const minutes = String(bookingTime.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

export default function BookingConfirmationScreen() {
  const router = useRouter();
  const { signedInPhone } = useAuth();
  const {
    date,
    time,
    guests,
    tableNumber,
    confirmedBooking,
    finishBooking,
  } = useBookingDraft();
  const { orderItems, notes, clearPreOrder } = usePreOrder();
  const [shortNoticeAccepted, setShortNoticeAccepted] = useState(false);
  const total = orderItems.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const longestPrep = orderItems.reduce((longest, item) => Math.max(longest, item.menuItem.prepMinutes), 0);
  const kitchenStartTime = getKitchenStartTime(date, time, longestPrep);
  const selectedTable = mockTables.find((table) => table.number === tableNumber);
  const bookingDateTime = new Date(`${date}T${time}:00`).getTime();
  const minutesUntilBooking = (bookingDateTime - Date.now()) / 60_000;
  const shortNotice = orderItems.length > 0 && minutesUntilBooking >= 0 && minutesUntilBooking < 120;

  function confirmBooking() {
    if (!selectedTable || !signedInPhone) return;
    if (shortNotice && !shortNoticeAccepted) {
      setShortNoticeAccepted(true);
      return;
    }

    finishBooking({
      date,
      time,
      guests,
      tableNumber: selectedTable.number,
      status: "confirmed",
      preOrder: orderItems.length > 0
        ? {
            orderItems: [...orderItems],
            notes,
            total,
            kitchenStartTime,
          }
        : null,
    });
    clearPreOrder();
  }

  if (confirmedBooking) {
    const confirmedTable = mockTables.find((table) => table.number === confirmedBooking.tableNumber);
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.successMark}><Text style={styles.successMarkText}>✓</Text></View>
        <Text style={styles.title}>Successfully booked</Text>
        <View style={styles.prototypeNotice}>
          <Text style={styles.noticeText}>Fictional prototype booking confirmation. This is not a live reservation.</Text>
        </View>
        <View style={styles.detailCard}>
          <Text style={styles.detailHeading}>Booking confirmed</Text>
          <Text style={styles.detailText}>{confirmedBooking.date} at {confirmedBooking.time}</Text>
          <Text style={styles.detailText}>Table T{confirmedBooking.tableNumber} · {confirmedBooking.guests} people</Text>
          {confirmedTable ? <Text style={styles.detailText}>{confirmedTable.seats} seats</Text> : null}
          <Text style={styles.statusText}>Status: {confirmedBooking.status}</Text>
        </View>

        {confirmedBooking.preOrder ? (
          <View style={styles.detailCard}>
            <Text style={styles.detailHeading}>Pre-order sent to the kitchen</Text>
            {confirmedBooking.preOrder.orderItems.map((item) => (
              <Text key={item.menuItem.name} style={styles.detailText}>
                {item.quantity} × {item.menuItem.name}
              </Text>
            ))}
            {!!confirmedBooking.preOrder.notes && (
              <Text style={styles.detailText}>Note: {confirmedBooking.preOrder.notes}</Text>
            )}
            <Text style={styles.totalText}>Total: {formatPrice(confirmedBooking.preOrder.total)}</Text>
            <Text style={styles.detailText}>Arrive at: {confirmedBooking.time}</Text>
            <Text style={styles.detailText}>Kitchen start time: {confirmedBooking.preOrder.kitchenStartTime}</Text>
          </View>
        ) : null}

        <Pressable accessibilityRole="button" onPress={() => router.replace("/home")} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Proceed to Home</Text>
        </Pressable>
      </ScrollView>
    );
  }

  if (!selectedTable || !signedInPhone) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.title}>Booking details unavailable</Text>
        <Text style={styles.body}>Return to booking choices and select a free table to continue.</Text>
        <Pressable accessibilityRole="button" onPress={() => router.replace("/bookings")} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Back to booking choices</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>Review your booking</Text>
      <Text style={styles.body}>Check the details before confirming.</Text>
      <View style={styles.detailCard}>
        <Text style={styles.detailHeading}>Table booking</Text>
        <Text style={styles.detailText}>{date} at {time}</Text>
        <Text style={styles.detailText}>Table T{selectedTable.number} · {guests} people ({selectedTable.seats} seats)</Text>
      </View>

      {orderItems.length > 0 ? (
        <View style={styles.detailCard}>
          <Text style={styles.detailHeading}>Pre-order</Text>
          {orderItems.map((item) => (
            <Text key={item.menuItem.name} style={styles.detailText}>
              {item.quantity} × {item.menuItem.name} · {formatPrice(item.menuItem.price * item.quantity)}
            </Text>
          ))}
          {!!notes && <Text style={styles.detailText}>Note: {notes}</Text>}
          <Text style={styles.totalText}>Total: {formatPrice(total)}</Text>
          <Text style={styles.detailText}>Kitchen start time: {kitchenStartTime}</Text>
        </View>
      ) : (
        <View style={styles.detailCard}>
          <Text style={styles.detailHeading}>No pre-order</Text>
          <Text style={styles.detailText}>This booking is for a table only.</Text>
        </View>
      )}

      {shortNotice ? (
        <View accessibilityRole="alert" style={styles.warningCard}>
          <Text style={styles.warningTitle}>Short notice</Text>
          <Text style={styles.body}>Your booking is less than two hours away. Pre-ordered meals may still be cooking when you arrive.</Text>
          {shortNoticeAccepted ? (
            <Text style={styles.warningTitle}>You accepted the short-notice warning. Confirm when ready.</Text>
          ) : (
            <Text style={styles.detailText}>You can continue with the pre-order or go back to change your booking.</Text>
          )}
        </View>
      ) : null}

      <Pressable accessibilityRole="button" onPress={confirmBooking} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>
          {shortNotice && !shortNoticeAccepted ? "Accept and continue" : "Confirm booking"}
        </Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.secondaryButton}>
        <Text style={styles.secondaryButtonText}>Go back</Text>
      </Pressable>
      <Text style={styles.hint}>No payment is taken. Prototype booking and kitchen handoff only.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { flexGrow: 1, gap: 16, padding: 20, paddingBottom: 32, backgroundColor: "#FFF9F0" },
  emptyState: { flex: 1, justifyContent: "center", gap: 16, padding: 24, backgroundColor: "#FFF9F0" },
  title: { color: "#3F271C", fontSize: 28, fontWeight: "700" },
  body: { color: "#59483D", fontSize: 18, lineHeight: 25 },
  prototypeNotice: { borderRadius: 12, padding: 14, backgroundColor: "#F2E4D3" },
  noticeText: { color: "#49372B", fontSize: 18, lineHeight: 24 },
  detailCard: { gap: 8, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: "#D8C8B8", backgroundColor: "#FFFFFF" },
  detailHeading: { color: "#3F271C", fontSize: 20, fontWeight: "700" },
  detailText: { color: "#49372B", fontSize: 18, lineHeight: 25 },
  totalText: { color: "#6D321F", fontSize: 20, fontWeight: "700" },
  statusText: { color: "#315331", fontSize: 18, fontWeight: "700" },
  warningCard: { gap: 10, padding: 16, borderRadius: 14, borderWidth: 2, borderColor: "#9A6559", backgroundColor: "#F1E4E0" },
  warningTitle: { color: "#67392F", fontSize: 20, fontWeight: "700" },
  successMark: { width: 64, height: 64, alignItems: "center", justifyContent: "center", alignSelf: "center", borderRadius: 32, backgroundColor: "#3B8C4B" },
  successMarkText: { color: "#FFFFFF", fontSize: 38, fontWeight: "700" },
  primaryButton: { minHeight: 56, alignItems: "center", justifyContent: "center", paddingHorizontal: 16, borderRadius: 14, backgroundColor: "#8B3D24" },
  primaryButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700", textAlign: "center" },
  secondaryButton: { minHeight: 56, alignItems: "center", justifyContent: "center", paddingHorizontal: 16, borderRadius: 14, backgroundColor: "#E8D6C1" },
  secondaryButtonText: { color: "#3F271C", fontSize: 18, fontWeight: "700" },
  hint: { color: "#766A60", fontSize: 16, lineHeight: 22 },
});
