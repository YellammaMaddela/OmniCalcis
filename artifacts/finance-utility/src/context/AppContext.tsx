import { createContext, useContext, ReactNode, useMemo } from "react";
import { useLocalStorage } from "../lib/storage";
import { getCurrencySymbol } from "../lib/locales";

type AppContextType = {
  languageCode: string;
  setLanguageCode: (lang: string) => void;
  currencyCode: string;
  setCurrencyCode: (curr: string) => void;
  currencySymbol: string;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [languageCode, setLanguageCode] = useLocalStorage("finapp_language", "en");
  const [currencyCode, setCurrencyCode] = useLocalStorage("finapp_currency", "INR");

  const currencySymbol = useMemo(() => getCurrencySymbol(currencyCode), [currencyCode]);

  return (
    <AppContext.Provider value={{ languageCode, setLanguageCode, currencyCode, setCurrencyCode, currencySymbol }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
}
