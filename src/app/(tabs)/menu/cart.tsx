import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { DishImagePlaceholder } from "@/components/dish-image-placeholder";
import { formatPrice, portionPresentationByMenuItemName } from "@/data/menu-items";
import { usePreOrder } from "@/state/pre-order-context";

export default function PreOrderCartScreen() {
  const router = useRouter();
  const { orderItems, notes, setNotes, setQuantity } = usePreOrder();
  const total = orderItems.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0,
  );

  function handleProceed() {
    router.push("/bookings");
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>Pre-order</Text>
      <View accessibilityRole="text" style={styles.notice}>
        <Text style={styles.noticeText}>Fictional prototype menu values are not final restaurant prices.</Text>
      </View>

      {orderItems.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Your pre-order is empty</Text>
          <Text style={styles.body}>Choose dishes from the menu to add them here.</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace("/menu")}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>View menu</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <View style={styles.items}>
            {orderItems.map((item) => {
              const presentation = portionPresentationByMenuItemName[item.menuItem.name];
              const subtotal = item.menuItem.price * item.quantity;
              return (
                <View key={item.menuItem.name} style={styles.card}>
                  <DishImagePlaceholder compact label={presentation.photoLabel} />
                  <View style={styles.itemDetails}>
                    <Text style={styles.itemName}>{presentation.dishName}</Text>
                    <Text style={styles.itemText}>{presentation.portionLabel} portion</Text>
                    <Text style={styles.itemText}>Unit: {formatPrice(item.menuItem.price)}</Text>
                    <Text style={styles.subtotal}>Subtotal: {formatPrice(subtotal)}</Text>
                    <View style={styles.quantityControls}>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Decrease ${presentation.dishName} quantity`}
                        onPress={() => setQuantity(item.menuItem.name, item.quantity - 1)}
                        style={styles.quantityButton}
                      >
                        <Text style={styles.quantityButtonText}>−</Text>
                      </Pressable>
                      <Text accessibilityLiveRegion="polite" style={styles.quantity}>
                        {item.quantity}
                      </Text>
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={`Increase ${presentation.dishName} quantity`}
                        onPress={() => setQuantity(item.menuItem.name, item.quantity + 1)}
                        style={styles.quantityButton}
                      >
                        <Text style={styles.quantityButtonText}>+</Text>
                      </Pressable>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>

          <Text style={styles.noteLabel}>Allergies or preferences</Text>
          <TextInput
            accessibilityLabel="Allergies or preferences note"
            multiline
            onChangeText={setNotes}
            placeholder="Add a note for the kitchen"
            placeholderTextColor="#766A60"
            style={styles.noteInput}
            textAlignVertical="top"
            value={notes}
          />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text accessibilityLiveRegion="polite" style={styles.totalValue}>
              {formatPrice(total)}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.replace("/menu")}
            style={styles.secondaryButton}
          >
            <Text style={styles.secondaryButtonText}>Add more dishes</Text>
          </Pressable>
          <Pressable accessibilityRole="button" onPress={handleProceed} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>Proceed</Text>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: 16,
    padding: 20,
    paddingBottom: 32,
    backgroundColor: "#FFF9F0",
  },
  title: { color: "#3F271C", fontSize: 28, fontWeight: "700" },
  notice: { borderRadius: 12, padding: 14, backgroundColor: "#F2E4D3" },
  noticeText: { color: "#49372B", fontSize: 18, lineHeight: 24 },
  emptyState: { flex: 1, justifyContent: "center", gap: 16 },
  emptyTitle: { color: "#3F271C", fontSize: 22, fontWeight: "700" },
  body: { color: "#59483D", fontSize: 18 },
  primaryButton: {
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#8B3D24",
  },
  primaryButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  items: { gap: 14 },
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    padding: 12,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E6D6C5",
  },
  itemDetails: { flex: 1, gap: 6 },
  itemName: { color: "#3F271C", fontSize: 18, fontWeight: "700" },
  itemText: { color: "#59483D", fontSize: 18 },
  subtotal: { color: "#6D321F", fontSize: 18, fontWeight: "600" },
  quantityControls: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 4 },
  quantityButton: {
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#E8D6C1",
  },
  quantityButtonText: { color: "#3F271C", fontSize: 24, fontWeight: "700" },
  quantity: { color: "#3F271C", fontSize: 20, fontWeight: "700", minWidth: 20, textAlign: "center" },
  noteLabel: { color: "#3F271C", fontSize: 18, fontWeight: "700", marginTop: 8 },
  noteInput: {
    minHeight: 96,
    borderWidth: 1,
    borderColor: "#B69A82",
    borderRadius: 12,
    padding: 14,
    backgroundColor: "#FFFFFF",
    color: "#3F271C",
    fontSize: 18,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#D8C8B8",
  },
  totalLabel: { color: "#3F271C", fontSize: 20, fontWeight: "700" },
  totalValue: { color: "#3F271C", fontSize: 20, fontWeight: "700", textAlign: "right" },
  secondaryButton: {
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#E8D6C1",
  },
  secondaryButtonText: { color: "#3F271C", fontSize: 18, fontWeight: "700" },
});
