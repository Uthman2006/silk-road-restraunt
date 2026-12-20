import { Stack } from "expo-router";

import { CartButton } from "@/components/cart-button";

export default function MenuStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#FFF9F0" },
        headerTintColor: "#3F271C",
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen
        name="[slug]"
        options={{ title: "Dish details", headerRight: () => <CartButton /> }}
      />
      <Stack.Screen name="cart" options={{ title: "Pre-order" }} />
    </Stack>
  );
}
