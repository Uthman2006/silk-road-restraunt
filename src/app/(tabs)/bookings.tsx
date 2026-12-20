import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import {
  findNextFreeTime,
  floorPlanRows,
  isTableFree,
  isValidBookingDate,
  mockTables,
  sampleBookingDate,
  timeSlots,
} from "@/data/booking-options";
import { useAuth } from "@/state/auth-context";
import { useBookingDraft } from "@/state/booking-draft-context";
import { usePreOrder } from "@/state/pre-order-context";

export default function BookingsScreen() {
  const { signedInPhone } = useAuth();
  const router = useRouter();
  const {
    date,
    time,
    guests,
    tableNumber,
    setDate,
    setTime,
    setGuests,
    setTableNumber,
    startBookingFlow,
    clearConfirmedBooking,
  } = useBookingDraft();
  const { orderItems } = usePreOrder();
  const validDate = isValidBookingDate(date);
  const selectedTable = mockTables.find((table) => table.number === tableNumber);
  const suitableTables = validDate
    ? mockTables.filter((table) => table.seats >= guests && isTableFree(table.number, date, time))
    : [];
  const nextTime = validDate && suitableTables.length === 0
    ? findNextFreeTime(date, time, guests)
    : undefined;

  useEffect(() => {
    if (orderItems.length > 0) startBookingFlow();
  }, [orderItems.length, startBookingFlow]);

  function updateDate(value: string) {
    setDate(value);
    setTableNumber(null);
    clearConfirmedBooking();
  }
  function updateTime(value: string) {
    setTime(value);
    setTableNumber(null);
    clearConfirmedBooking();
  }
  function updateGuests(value: number) {
    setGuests(value);
    setTableNumber(null);
    clearConfirmedBooking();
  }

  function handleProceed() {
    if (tableNumber === null) return;
    startBookingFlow();
    if (!signedInPhone) {
      router.push({ pathname: "/login", params: { returnTo: "/booking-confirmation" } });
      return;
    }
    router.push("/booking-confirmation");
  }

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Book a table</Text>
      <Text style={styles.body}>{signedInPhone ? `Signed in as ${signedInPhone}` : "Choose your booking details, then select a free table to continue."}</Text>
      <View style={styles.prototypeNotice}>
        <Text style={styles.noticeText}>Fictional prototype floor plan and availability. Positions and busy times are placeholders.</Text>
      </View>

      <View accessibilityLabel="Fictional restaurant floor plan" style={styles.floorPlan}>
        <View style={styles.windows}><Text style={styles.fixtureLabel}>WINDOWS · PLACEHOLDER</Text></View>
        {floorPlanRows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.tableRow}>
            {row.map((tableNumberInPlan) => {
              const table = mockTables.find((item) => item.number === tableNumberInPlan)!;
              return (
                <TableButton
                  key={table.number}
                  number={table.number}
                  seats={table.seats}
                  available={validDate && isTableFree(table.number, date, time) && table.seats >= guests}
                  selected={table.number === tableNumber}
                  onPress={() => {
                    setTableNumber(table.number);
                    clearConfirmedBooking();
                  }}
                />
              );
            })}
          </View>
        ))}
        <View style={styles.bottomArea}>
          <Text style={styles.legendText}>Free · Busy · Selected</Text>
          <View accessible accessibilityLabel="WC placeholder" style={styles.wcMarker}><Text style={styles.wcText}>WC</Text></View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Date</Text>
      <TextInput accessibilityLabel="Booking date in year-month-day format" autoCapitalize="none"
        onChangeText={updateDate} placeholder="YYYY-MM-DD" placeholderTextColor="#766A60"
        style={styles.dateInput} value={date} />
      {!validDate ? <Text accessibilityRole="alert" style={styles.errorText}>Enter a valid date as YYYY-MM-DD.</Text> : null}
      <Text style={styles.hint}>Sample date: Friday, {sampleBookingDate}. Other dates use open mock tables.</Text>

      <Text style={styles.sectionTitle}>Time</Text>
      <View style={styles.timeGrid}>
        {timeSlots.map((slot) => {
          const active = slot === time;
          return (
            <Pressable accessibilityRole="button" accessibilityState={{ selected: active }} key={slot}
              onPress={() => updateTime(slot)} style={[styles.timeButton, active && styles.timeButtonSelected]}>
              <Text style={[styles.timeText, active && styles.timeTextSelected]}>{slot}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.sectionTitle}>Number of people</Text>
      <View style={styles.guestControls}>
        <Pressable accessibilityRole="button" accessibilityLabel="Remove one person" disabled={guests <= 1}
          onPress={() => updateGuests(guests - 1)} style={[styles.guestButton, guests <= 1 && styles.disabledButton]}>
          <Text style={styles.guestButtonText}>−</Text>
        </Pressable>
        <Text accessibilityLiveRegion="polite" style={styles.guestCount}>{guests}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Add one person" disabled={guests >= 6}
          onPress={() => updateGuests(guests + 1)} style={[styles.guestButton, guests >= 6 && styles.disabledButton]}>
          <Text style={styles.guestButtonText}>+</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Choose a free table</Text>
      <Text style={styles.body}>Busy tables or tables too small for your group are unavailable.</Text>
      {validDate && suitableTables.length === 0 ? (
        <View accessibilityRole="alert" style={styles.unavailableNotice}>
          <Text style={styles.unavailableTitle}>No suitable table at {time}</Text>
          {nextTime ? <>
            <Text style={styles.body}>The next mock opening for {guests} people is {nextTime}.</Text>
            <Pressable accessibilityRole="button" onPress={() => updateTime(nextTime)} style={styles.suggestButton}>
              <Text style={styles.suggestButtonText}>Choose {nextTime}</Text>
            </Pressable>
          </> : <Text style={styles.body}>No later suitable mock time is available today.</Text>}
        </View>
      ) : null}
      {tableNumber !== null && selectedTable && validDate && isTableFree(tableNumber, date, time) && selectedTable.seats >= guests ? (
        <View style={styles.reviewCard}>
          <Text style={styles.reviewTitle}>Booking choice</Text>
          <Text style={styles.reviewText}>{date} at {time}</Text>
          <Text style={styles.reviewText}>{guests} people · Table T{tableNumber} ({selectedTable.seats} seats)</Text>
          <Text style={styles.reviewHint}>Review your choices. Proceed to continue.</Text>
          <Pressable accessibilityRole="button" onPress={handleProceed} style={styles.proceedButton}>
            <Text style={styles.proceedButtonText}>Proceed</Text>
          </Pressable>
        </View>
      ) : null}
      <Text style={styles.hint}>Tap a free table on the plan to review your choice.</Text>
      <View style={styles.tableKey}><Text style={styles.keyItem}>○ Free</Text><Text style={styles.keyItem}>× Busy</Text><Text style={styles.keyItem}>✓ Selected</Text></View>
    </ScrollView>
  );
}

function TableButton({ number, seats, available, selected, onPress }: {
  number: number; seats: number; available: boolean; selected: boolean; onPress: () => void;
}) {
  const disabled = !available;
  const stateLabel = selected ? "selected" : available ? "free" : "busy or too small";
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Table T${number}, ${seats} seats, ${stateLabel}`}
      accessibilityState={{ disabled, selected }} disabled={disabled} onPress={onPress}
      style={[styles.tableButton, disabled && styles.tableUnavailable, selected && styles.tableSelected]}>
      <Text style={[styles.tableNumber, disabled && styles.tableUnavailableText, selected && styles.tableSelectedText]}>{selected ? "✓ " : disabled ? "× " : "○ "}T{number}</Text>
      <Text style={[styles.tableSeats, disabled && styles.tableUnavailableText, selected && styles.tableSelectedText]}>{seats} seats</Text>
      <Text style={[styles.tableStatus, disabled && styles.tableUnavailableText, selected && styles.tableSelectedText]}>{selected ? "Selected" : disabled ? "Unavailable" : "Free"}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { gap: 14, padding: 20, paddingBottom: 32, backgroundColor: "#FFF9F0" },
  title: { color: "#3F271C", fontSize: 28, fontWeight: "700" },
  body: { color: "#59483D", fontSize: 18, lineHeight: 25 },
  prototypeNotice: { borderRadius: 12, padding: 14, backgroundColor: "#F2E4D3" },
  noticeText: { color: "#49372B", fontSize: 18, lineHeight: 24 },
  floorPlan: { gap: 12, padding: 14, borderRadius: 18, borderWidth: 2, borderColor: "#B69A82", backgroundColor: "#F9F1E7" },
  windows: { height: 42, alignItems: "center", justifyContent: "center", borderTopWidth: 5, borderColor: "#8BB9C7", backgroundColor: "#E6F2F4" },
  fixtureLabel: { color: "#314E55", fontSize: 16, fontWeight: "700" },
  tableRow: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  tableButton: { flex: 1, minHeight: 88, alignItems: "center", justifyContent: "center", gap: 2, padding: 6, borderWidth: 2, borderColor: "#638A61", borderRadius: 14, backgroundColor: "#E8F2E6" },
  tableUnavailable: { borderColor: "#9A6559", backgroundColor: "#F1E4E0" },
  tableSelected: { borderColor: "#6D321F", backgroundColor: "#8B3D24" },
  tableNumber: { color: "#315331", fontSize: 18, fontWeight: "700" },
  tableSeats: { color: "#315331", fontSize: 16 },
  tableStatus: { color: "#315331", fontSize: 14, fontWeight: "600" },
  tableUnavailableText: { color: "#67392F" },
  tableSelectedText: { color: "#FFFFFF" },
  bottomArea: { minHeight: 46, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  legendText: { color: "#59483D", fontSize: 15 },
  wcMarker: { minWidth: 56, minHeight: 42, alignItems: "center", justifyContent: "center", borderRadius: 8, borderWidth: 2, borderColor: "#6D7890", backgroundColor: "#E8EAF0" },
  wcText: { color: "#303B50", fontSize: 18, fontWeight: "700" },
  sectionTitle: { color: "#3F271C", fontSize: 21, fontWeight: "700", marginTop: 6 },
  dateInput: { minHeight: 56, borderWidth: 1, borderColor: "#B69A82", borderRadius: 12, paddingHorizontal: 14, backgroundColor: "#FFFFFF", color: "#3F271C", fontSize: 18 },
  errorText: { color: "#8B2F24", fontSize: 18 },
  hint: { color: "#766A60", fontSize: 16, lineHeight: 22 },
  timeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  timeButton: { minWidth: 78, minHeight: 56, alignItems: "center", justifyContent: "center", paddingHorizontal: 8, borderRadius: 12, borderWidth: 1, borderColor: "#B69A82", backgroundColor: "#FFFFFF" },
  timeButtonSelected: { borderColor: "#8B3D24", backgroundColor: "#8B3D24" },
  timeText: { color: "#3F271C", fontSize: 18, fontWeight: "600" },
  timeTextSelected: { color: "#FFFFFF" },
  guestControls: { flexDirection: "row", alignItems: "center", gap: 16 },
  guestButton: { width: 56, height: 56, alignItems: "center", justifyContent: "center", borderRadius: 12, backgroundColor: "#E8D6C1" },
  disabledButton: { opacity: 0.45 },
  guestButtonText: { color: "#3F271C", fontSize: 28, fontWeight: "700" },
  guestCount: { minWidth: 28, textAlign: "center", color: "#3F271C", fontSize: 22, fontWeight: "700" },
  unavailableNotice: { gap: 10, padding: 14, borderRadius: 12, backgroundColor: "#F1E4E0", borderWidth: 1, borderColor: "#9A6559" },
  unavailableTitle: { color: "#67392F", fontSize: 20, fontWeight: "700" },
  suggestButton: { minHeight: 56, alignItems: "center", justifyContent: "center", paddingHorizontal: 16, borderRadius: 12, backgroundColor: "#6D321F" },
  suggestButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  reviewCard: { gap: 8, padding: 16, borderRadius: 14, borderWidth: 2, borderColor: "#8B3D24", backgroundColor: "#FFFFFF" },
  reviewTitle: { color: "#3F271C", fontSize: 20, fontWeight: "700" },
  reviewText: { color: "#3F271C", fontSize: 18 },
  reviewHint: { color: "#766A60", fontSize: 16, lineHeight: 22 },
  proceedButton: { minHeight: 56, alignItems: "center", justifyContent: "center", borderRadius: 12, backgroundColor: "#8B3D24" },
  proceedButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  tableKey: { flexDirection: "row", justifyContent: "space-around", paddingVertical: 10 },
  keyItem: { color: "#49372B", fontSize: 16, fontWeight: "600" },
});
