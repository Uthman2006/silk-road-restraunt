import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useAuth } from "@/state/auth-context";

export default function ProfileScreen() {
  const router = useRouter();
  const { signedInPhone } = useAuth();

  if (!signedInPhone) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Your profile</Text>
        <Text style={styles.body}>Create an account or log in to open your profile.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: "/login", params: { returnTo: "/profile" } })}
          style={styles.primaryButton}
        >
          <Text style={styles.primaryButtonText}>Sign in</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: "/signup", params: { returnTo: "/profile" } })}
          style={styles.secondaryButton}
        >
          <Text style={styles.secondaryButtonText}>Create an account</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.body}>Signed in as {signedInPhone}</Text>
      <Text style={styles.body}>Your bookings and profile details will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  title: { color: "#3F271C", fontSize: 28, fontWeight: "700", marginBottom: 12 },
  body: { color: "#59483D", fontSize: 18 },
  primaryButton: { minHeight: 56, minWidth: 200, alignItems: "center", justifyContent: "center", paddingHorizontal: 20, borderRadius: 14, backgroundColor: "#8B3D24" },
  primaryButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  secondaryButton: { minHeight: 56, minWidth: 200, alignItems: "center", justifyContent: "center", paddingHorizontal: 20, borderRadius: 14, backgroundColor: "#E8D6C1" },
  secondaryButtonText: { color: "#3F271C", fontSize: 18, fontWeight: "700" },
});
