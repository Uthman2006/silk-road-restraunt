import { SymbolView } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";

type DishImagePlaceholderProps = {
  label: string;
  compact?: boolean;
};

export function DishImagePlaceholder({ label, compact = false }: DishImagePlaceholderProps) {
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      style={compact ? styles.card : styles.detail}
    >
      <SymbolView
        name={{ ios: "fork.knife", android: "restaurant", web: "restaurant" }}
        size={compact ? 28 : 44}
        tintColor="#8B3D24"
      />
      <Text style={styles.label}>Sample photo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 88,
    minHeight: 88,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    borderRadius: 12,
    backgroundColor: "#E8D6C1",
  },
  detail: {
    width: "100%",
    minHeight: 220,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: 18,
    backgroundColor: "#E8D6C1",
  },
  label: { color: "#59483D", fontSize: 18 },
});
