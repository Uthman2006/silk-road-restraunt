import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";

import { getReturnPath } from "@/auth/return-path";
import { useAuth } from "@/state/auth-context";

export default function LoginScreen() {
  const router = useRouter();
  const { returnTo: returnToParam } = useLocalSearchParams<{ returnTo?: string }>();
  const returnTo = getReturnPath(returnToParam);
  const { signIn, storageReady, storageError } = useAuth();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin() {
    if (!storageReady) {
      setError("Account storage is still loading. Try again in a moment.");
      return;
    }
    if (!phone.trim() || !password) {
      setError("Enter your phone number and password.");
      return;
    }
    if (!signIn(phone, password)) {
      setError("That phone number and password do not match an account.");
      return;
    }
    setError("");
    router.replace(returnTo);
  }

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Log in</Text>
      <Text style={styles.body}>Use the phone number and password from your local account.</Text>
      <TextInput
        accessibilityLabel="Phone number"
        autoComplete="tel"
        autoCapitalize="none"
        keyboardType="phone-pad"
        onChangeText={setPhone}
        placeholder="Phone number"
        placeholderTextColor="#766A60"
        style={styles.input}
        value={phone}
      />
      <TextInput
        accessibilityLabel="Password"
        autoCapitalize="none"
        onChangeText={setPassword}
        placeholder="Password"
        placeholderTextColor="#766A60"
        secureTextEntry
        style={styles.input}
        value={password}
      />
      {!!(error || storageError) && (
        <Text accessibilityRole="alert" style={styles.error}>
          {error || storageError}
        </Text>
      )}
      <Pressable accessibilityRole="button" onPress={handleLogin} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Log in</Text>
      </Pressable>
      <View style={styles.linkRow}>
        <Text style={styles.body}>New here? </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: "/signup", params: { returnTo } })}
          style={styles.linkButton}
        >
          <Text style={styles.linkText}>Create an account</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    justifyContent: "center",
    gap: 16,
    padding: 24,
    backgroundColor: "#FFF9F0",
  },
  title: { color: "#3F271C", fontSize: 30, fontWeight: "700" },
  body: { color: "#59483D", fontSize: 18, lineHeight: 25 },
  input: {
    minHeight: 56,
    borderWidth: 1,
    borderColor: "#B69A82",
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: "#FFFFFF",
    color: "#3F271C",
    fontSize: 18,
  },
  error: { color: "#A12F26", fontSize: 18 },
  primaryButton: {
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#8B3D24",
  },
  primaryButtonText: { color: "#FFFFFF", fontSize: 18, fontWeight: "700" },
  linkRow: { flexDirection: "row", flexWrap: "wrap", alignItems: "center" },
  linkButton: { minHeight: 56, justifyContent: "center" },
  linkText: { color: "#8B3D24", fontSize: 18, fontWeight: "700" },
});
