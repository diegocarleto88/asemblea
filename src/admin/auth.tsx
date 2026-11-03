import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

const HASH_KEY = "asemblea.admin.hash";
const SESSION_KEY = "asemblea.admin.session";

async function sha256(text: string) {
  const data = new TextEncoder().encode(`asemblea.admin:${text}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function readStorage(storage: Storage, key: string) {
  try {
    return storage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function writeStorage(storage: Storage, key: string, value: string) {
  try {
    if (value) storage.setItem(key, value);
    else storage.removeItem(key);
  } catch {
    /* segue só na memória */
  }
}

type AdminValue = {
  hasPassword: boolean;
  authed: boolean;
  setup: (password: string) => Promise<void>;
  login: (password: string) => Promise<boolean>;
  logout: () => void;
};

const AdminContext = createContext<AdminValue | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [hash, setHash] = useState(() => readStorage(localStorage, HASH_KEY));
  const [session, setSession] = useState(() => readStorage(sessionStorage, SESSION_KEY));

  const value = useMemo<AdminValue>(
    () => ({
      hasPassword: hash.length > 0,
      authed: hash.length > 0 && session === hash,
      setup: async (password) => {
        const next = await sha256(password);
        writeStorage(localStorage, HASH_KEY, next);
        writeStorage(sessionStorage, SESSION_KEY, next);
        setHash(next);
        setSession(next);
      },
      login: async (password) => {
        const next = await sha256(password);
        if (next !== hash) return false;
        writeStorage(sessionStorage, SESSION_KEY, next);
        setSession(next);
        return true;
      },
      logout: () => {
        writeStorage(sessionStorage, SESSION_KEY, "");
        setSession("");
      },
    }),
    [hash, session],
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const value = useContext(AdminContext);
  if (!value) throw new Error("useAdmin fora do AdminProvider");
  return value;
}
