import { Tabs } from "expo-router";
import { SymbolView } from "expo-symbols";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: "#FFF9F0" },
        tabBarActiveTintColor: "#8B3D24",
        tabBarInactiveTintColor: "#766A60",
        tabBarLabelStyle: { fontSize: 14, fontWeight: "600" },
        tabBarStyle: { backgroundColor: "#FFFFFF", height: 64, paddingTop: 8 },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "house.fill", android: "home", web: "home" }}
              size={22}
              tintColor={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="menu"
        options={{
          title: "Menu",
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "book.closed.fill", android: "restaurant_menu", web: "restaurant_menu" }}
              size={22}
              tintColor={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="bookings"
        options={{
          title: "Bookings",
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "calendar", android: "event_available", web: "event_available" }}
              size={22}
              tintColor={color}
            />
          ),
        }}
      />
      <Tabs.Screen name="booking-confirmation" options={{ href: null }} />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{ ios: "person.crop.circle.fill", android: "account_circle", web: "account_circle" }}
              size={22}
              tintColor={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
