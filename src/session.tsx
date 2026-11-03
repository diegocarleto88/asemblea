import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

const KEY = "asemblea.name";

type SessionValue = {
  name: string;
  saveName: (name: string) => void;
  clearName: () => void;
};

const SessionContext = createContext<SessionValue | null>(null);

function readName() {
  try {
    return localStorage.getItem(KEY)?.trim() ?? "";
  } catch {
    return "";
  }
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState(readName);

  const value = useMemo<SessionValue>(
    () => ({
      name,
      saveName: (next) => {
        const clean = next.trim().slice(0, 40);
        setName(clean);
        try {
          if (clean) localStorage.setItem(KEY, clean);
          else localStorage.removeItem(KEY);
        } catch {
          /* segue só na memória */
        }
      },
      clearName: () => {
        setName("");
        try {
          localStorage.removeItem(KEY);
        } catch {
          /* ignore */
        }
      },
    }),
    [name],
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const value = useContext(SessionContext);
  if (!value) throw new Error("useSession fora do SessionProvider");
  return value;
}
