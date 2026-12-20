import { useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleSheet } from "react-native";

export function CartButton() {
  const router = useRouter();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Open pre-order cart"
      onPress={() => router.push("/menu/cart")}
      style={styles.button}
    >
      <SymbolView
        name={{ ios: "cart", android: "shopping_cart", web: "shopping_cart" }}
        size={24}
        tintColor="#8B3D24"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
  },
});
