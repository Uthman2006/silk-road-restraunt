import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from "react-native";

import { useAuth } from "@/state/auth-context";

const TEST_CODE = "123456";

export default function VerifySignupScreen() {
  const router = useRouter();
  const { clearPendingSignup, createAccount, pendingSignup, storageError } = useAuth();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  async function handleVerify() {
    if (!pendingSignup) {
      setError("Start signup before entering a verification code.");
      return;
    }
    if (code !== TEST_CODE) {
      setError("That test code is not correct. Try 123456.");
      return;
    }

    const accountCreated = await createAccount(pendingSignup.phone, pendingSignup.password);
    if (!accountCreated) {
      setError(storageError ?? "The account could not be created. Try again.");
      return;
    }

    const returnTo = pendingSignup.returnTo;
    clearPendingSignup();
    router.replace(returnTo);
  }

  if (!pendingSignup) {
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Verify your account</Text>
        <Text accessibilityRole="alert" style={styles.error}>
          Start signup before entering a verification code.
        </Text>
        <Pressable accessibilityRole="button" onPress={() => router.replace("/signup")} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Create an account</Text>
        </Pressable>
      </ScrollView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Two-factor verification</Text>
      <Text style={styles.body}>For this prototype, no SMS is sent.</Text>
      <Text style={styles.codeNotice}>Fixed test code: {TEST_CODE}</Text>
      <TextInput
        accessibilityLabel="Test verification code"
        autoComplete="one-time-code"
        keyboardType="number-pad"
        maxLength={6}
        onChangeText={(value) => {
          setCode(value);
          setError("");
        }}
        placeholder="Enter 6-digit code"
        placeholderTextColor="#766A60"
        style={styles.input}
        value={code}
      />
      {!!(error || storageError) && (
        <Text accessibilityRole="alert" style={styles.error}>
          {error || storageError}
        </Text>
      )}
      <Pressable accessibilityRole="button" onPress={handleVerify} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Verify and create account</Text>
      </Pressable>
      <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.secondaryButton}>
        <Text style={styles.secondaryButtonText}>Back to signup</Text>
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
  codeNotice: {
    color: "#6D321F",
    fontSize: 20,
    fontWeight: "700",
    backgroundColor: "#F2E4D3",
    padding: 16,
    borderRadius: 12,
  },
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
