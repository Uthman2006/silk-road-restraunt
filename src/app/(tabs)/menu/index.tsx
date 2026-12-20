import { useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { CartButton } from "@/components/cart-button";
import { DishImagePlaceholder } from "@/components/dish-image-placeholder";
import {
  dishPhotoPlaceholderLabels,
  formatPrice,
  getMenuItemSlug,
  menuItems,
} from "@/data/menu-items";

export default function MenuScreen() {
  const router = useRouter();
  const categories = [...new Set(menuItems.map((item) => item.category))];

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.titleRow}>
        <Text style={styles.title}>Menu</Text>
        <CartButton />
      </View>
      <View accessibilityRole="text" style={styles.notice}>
        <Text style={styles.noticeText}>
          Prototype menu: these dishes and prices are fictional samples, not the restaurant’s final menu.
        </Text>
      </View>

      {categories.map((category) => (
        <View key={category} style={styles.categorySection}>
          <Text style={styles.categoryTitle}>{category}</Text>
          {menuItems
            .filter((item) => item.category === category)
            .map((item) => {
              const slug = getMenuItemSlug(item.name);
              return (
                <Pressable
                  key={item.name}
                  accessibilityRole="button"
                  accessibilityLabel={`${item.name}, ${formatPrice(item.price)}. Open dish details.`}
                  onPress={() => router.push({ pathname: "/menu/[slug]", params: { slug } })}
                  style={styles.card}
                >
                  <DishImagePlaceholder
                    compact
                    label={dishPhotoPlaceholderLabels[slug]}
                  />
                  <View style={styles.cardText}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.price}>{formatPrice(item.price)}</Text>
                  </View>
                  <Text accessibilityElementsHidden style={styles.chevron}>
                    ›
                  </Text>
                </Pressable>
              );
            })}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 32,
    backgroundColor: "#FFF9F0",
  },
  titleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  title: { color: "#3F271C", fontSize: 30, fontWeight: "700" },
  notice: {
    borderRadius: 12,
    padding: 14,
    backgroundColor: "#F2E4D3",
    marginBottom: 24,
  },
  noticeText: { color: "#49372B", fontSize: 18, lineHeight: 24 },
  categorySection: { marginBottom: 24, gap: 12 },
  categoryTitle: { color: "#6D321F", fontSize: 22, fontWeight: "700" },
  card: {
    minHeight: 104,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 10,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E6D6C5",
  },
  cardText: { flex: 1, gap: 6 },
  itemName: { color: "#3F271C", fontSize: 18, fontWeight: "700" },
  price: { color: "#59483D", fontSize: 18 },
  chevron: { color: "#8B3D24", fontSize: 28, paddingHorizontal: 6 },
});
