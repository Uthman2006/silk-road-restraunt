import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>Silk Road Kitchen</Text>

      <View
        accessible
        accessibilityLabel="Illustration placeholder for the restaurant photo"
        style={styles.photoPlaceholder}
      >
        <Text style={styles.photoMark}>✦</Text>
        <Text style={styles.photoText}>Restaurant photo</Text>
      </View>

      <View style={styles.hours}>
        <Text style={styles.hoursLabel}>Open daily</Text>
        <Text style={styles.hoursValue}>11:00–23:00</Text>
      </View>

      <View style={styles.actions}>
        <Pressable accessibilityRole="button" onPress={() => router.push("/bookings")} style={styles.button}>
          <Text style={styles.buttonText}>Book a table</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={() => router.push("/menu")} style={[styles.button, styles.secondaryButton]}>
          <Text style={styles.secondaryButtonText}>View menu</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 32,
    backgroundColor: "#FFF9F0",
  },
  title: {
    color: "#3F271C",
    fontSize: 32,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 24,
  },
  photoPlaceholder: {
    minHeight: 220,
    borderRadius: 20,
    backgroundColor: "#E8D6C1",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  photoMark: { color: "#8B3D24", fontSize: 44, marginBottom: 8 },
  photoText: { color: "#59483D", fontSize: 18 },
  hours: { alignItems: "center", marginBottom: 28 },
  hoursLabel: { color: "#59483D", fontSize: 18, marginBottom: 4 },
  hoursValue: { color: "#3F271C", fontSize: 20, fontWeight: "600" },
  actions: { gap: 14 },
  button: {
    minHeight: 56,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#8B3D24",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  secondaryButton: {
    backgroundColor: "#E8D6C1",
  },
  buttonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  secondaryButtonText: { color: "#3F271C", fontSize: 18, fontWeight: "700", textAlign: "center" },
});
