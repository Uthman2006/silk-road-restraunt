import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

import type { AuthReturnPath } from "@/auth/return-path";

type MockAccount = {
  phone: string;
  password: string;
};

export type PendingSignup = MockAccount & {
  returnTo: AuthReturnPath;
};

type AuthContextValue = {
  signedInPhone: string | null;
  storageReady: boolean;
  storageError: string | null;
  pendingSignup: PendingSignup | null;
  isPhoneRegistered: (phone: string) => boolean;
  setPendingSignup: (signup: PendingSignup) => void;
  clearPendingSignup: () => void;
  createAccount: (phone: string, password: string) => Promise<boolean>;
  signIn: (phone: string, password: string) => boolean;
};

const ACCOUNT_STORAGE_KEY = "@silk-road-kitchen/mock-accounts";
const AuthContext = createContext<AuthContextValue | null>(null);

function normalizePhone(phone: string): string {
  return phone.trim();
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<MockAccount[]>([]);
  const [signedInPhone, setSignedInPhone] = useState<string | null>(null);
  const [pendingSignup, setPendingSignupState] = useState<PendingSignup | null>(null);
  const [storageReady, setStorageReady] = useState(false);
  const [storageError, setStorageError] = useState<string | null>(null);

  useEffect(() => {
    async function loadAccounts() {
      try {
        const savedAccounts = await AsyncStorage.getItem(ACCOUNT_STORAGE_KEY);
        if (!savedAccounts) return;

        const parsed: unknown = JSON.parse(savedAccounts);
        if (Array.isArray(parsed)) {
          setAccounts(
            parsed.filter(
              (account): account is MockAccount =>
                typeof account?.phone === "string" && typeof account?.password === "string",
            ),
          );
        }
      } catch {
        setStorageError("Saved account data could not be read from this device.");
      } finally {
        setStorageReady(true);
      }
    }

    void loadAccounts();
  }, []);

  function isPhoneRegistered(phone: string): boolean {
    const normalizedPhone = normalizePhone(phone);
    return accounts.some((account) => account.phone === normalizedPhone);
  }

  async function createAccount(phone: string, password: string): Promise<boolean> {
    const normalizedPhone = normalizePhone(phone);
    if (!storageReady || !normalizedPhone || !password || isPhoneRegistered(normalizedPhone)) {
      return false;
    }

    const nextAccounts = [...accounts, { phone: normalizedPhone, password }];
    try {
      await AsyncStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(nextAccounts));
      setAccounts(nextAccounts);
      setSignedInPhone(normalizedPhone);
      setStorageError(null);
      return true;
    } catch {
      setStorageError("The account could not be saved on this device.");
      return false;
    }
  }

  function signIn(phone: string, password: string): boolean {
    const normalizedPhone = normalizePhone(phone);
    const account = accounts.find(
      (savedAccount) => savedAccount.phone === normalizedPhone && savedAccount.password === password,
    );
    if (!account) return false;
    setSignedInPhone(account.phone);
    return true;
  }

  return (
    <AuthContext.Provider
      value={{
        signedInPhone,
        storageReady,
        storageError,
        pendingSignup,
        isPhoneRegistered,
        setPendingSignup: setPendingSignupState,
        clearPendingSignup: () => setPendingSignupState(null),
        createAccount,
        signIn,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
