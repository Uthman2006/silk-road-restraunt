import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { DishImagePlaceholder } from "@/components/dish-image-placeholder";
import {
  dishPhotoPlaceholderLabels,
  formatPrice,
  getMenuItemBySlug,
  getPortionVariants,
} from "@/data/menu-items";
import { usePreOrder } from "@/state/pre-order-context";

export default function DishScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const dish = getMenuItemBySlug(slug);
  const variants = getPortionVariants(slug);
  const [selectedMenuItemName, setSelectedMenuItemName] = useState(
    variants[0]?.menuItem.name ?? "",
  );
  const [wasAdded, setWasAdded] = useState(false);
  const { addItem } = usePreOrder();

  useEffect(() => {
    setSelectedMenuItemName(variants[0]?.menuItem.name ?? "");
    setWasAdded(false);
  }, [slug]);

  const selectedVariant = variants.find(
    (variant) => variant.menuItem.name === selectedMenuItemName,
  ) ?? variants[0];

  if (!dish || !selectedVariant || !slug) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.title}>Dish not found</Text>
        <Text style={styles.body}>Return to the Menu tab and choose a sample dish.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <DishImagePlaceholder label={dishPhotoPlaceholderLabels[slug]} />
      <Text style={styles.title}>{dish.name}</Text>
      <Text style={styles.category}>{dish.category}</Text>
      <Text style={styles.prepTime}>Preparation time: {selectedVariant.menuItem.prepMinutes} minutes</Text>

      <Text style={styles.sectionTitle}>Choose a portion</Text>
      <View style={styles.portions} accessibilityRole="radiogroup">
        {variants.map((variant) => {
          const isSelected = variant.menuItem.name === selectedVariant.menuItem.name;
          return (
            <Pressable
              key={variant.menuItem.name}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected }}
              onPress={() => {
                setSelectedMenuItemName(variant.menuItem.name);
                setWasAdded(false);
              }}
              style={isSelected ? styles.selectedPortion : styles.portion}
            >
              <Text style={isSelected ? styles.selectedPortionText : styles.portionText}>
                {variant.label}
              </Text>
              <Text style={isSelected ? styles.selectedPortionText : styles.portionText}>
                {formatPrice(variant.menuItem.price)}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        accessibilityRole="button"
        onPress={() => {
          addItem(selectedVariant.menuItem);
          setWasAdded(true);
        }}
        style={styles.addButton}
      >
        <Text style={styles.addButtonText}>Add to pre-order</Text>
      </Pressable>
      {wasAdded && (
        <Text accessibilityLiveRegion="polite" style={styles.addedMessage}>
          Added to pre-order
        </Text>
      )}
      <View accessibilityRole="text" style={styles.notice}>
        <Text style={styles.noticeText}>
          Fictional prototype sample. This is not a final restaurant menu item, portion, or price.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    gap: 14,
    padding: 20,
    paddingBottom: 32,
    backgroundColor: "#FFF9F0",
  },
  title: { color: "#3F271C", fontSize: 28, fontWeight: "700", marginTop: 6 },
  category: { color: "#59483D", fontSize: 18 },
  prepTime: { color: "#59483D", fontSize: 18 },
  sectionTitle: { color: "#3F271C", fontSize: 20, fontWeight: "700", marginTop: 8 },
  portions: { gap: 10 },
  portion: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#B69A82",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },
  selectedPortion: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    borderWidth: 2,
    borderColor: "#8B3D24",
    borderRadius: 12,
    backgroundColor: "#F2E4D3",
  },
  portionText: { color: "#49372B", fontSize: 18 },
  selectedPortionText: { color: "#6D321F", fontSize: 18, fontWeight: "700" },
  addButton: {
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    borderRadius: 14,
    backgroundColor: "#8B3D24",
  },
  addButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  addedMessage: { color: "#356646", fontSize: 18, textAlign: "center" },
  notice: { marginTop: 8, borderRadius: 12, padding: 14, backgroundColor: "#F2E4D3" },
  noticeText: { color: "#49372B", fontSize: 18, lineHeight: 24 },
  notFound: {
    flex: 1,
    justifyContent: "center",
    gap: 12,
    padding: 24,
    backgroundColor: "#FFF9F0",
  },
  body: { color: "#59483D", fontSize: 18 },
});
