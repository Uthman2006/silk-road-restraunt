import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";

import { getReturnPath } from "@/auth/return-path";
import { useAuth } from "@/state/auth-context";

export default function SignupScreen() {
  const router = useRouter();
  const { returnTo: returnToParam } = useLocalSearchParams<{ returnTo?: string }>();
  const returnTo = getReturnPath(returnToParam);
  const { isPhoneRegistered, setPendingSignup, storageReady, storageError } = useAuth();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSignup() {
    const normalizedPhone = phone.trim();
    if (!storageReady) {
      setError("Account storage is still loading. Try again in a moment.");
      return;
    }
    if (!normalizedPhone || !password) {
      setError("Enter a phone number and password.");
      return;
    }
    if (isPhoneRegistered(normalizedPhone)) {
      setError("An account already uses this phone number. Log in instead.");
      return;
    }

    setPendingSignup({ phone: normalizedPhone, password, returnTo });
    router.push("/verify");
  }

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Create an account</Text>
      <Text style={styles.body}>Sign up with your phone number and a password.</Text>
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
      <Pressable accessibilityRole="button" onPress={handleSignup} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Create account</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={() => router.replace({ pathname: "/login", params: { returnTo } })}
        style={styles.secondaryButton}
      >
        <Text style={styles.secondaryButtonText}>Log in instead</Text>
      </Pressable>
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
  secondaryButton: {
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#E8D6C1",
  },
  secondaryButtonText: { color: "#3F271C", fontSize: 18, fontWeight: "700" },
});
