import { createContext, useContext, ReactNode } from "react";
import { useLocalStorage } from "../lib/storage";

type AppContextType = {
  language: string;
  setLanguage: (lang: string) => void;
  currency: string;
  setCurrency: (curr: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useLocalStorage("finapp_language", "English");
  const [currency, setCurrency] = useLocalStorage("finapp_currency", "INR ₹");

  return (
    <AppContext.Provider value={{ language, setLanguage, currency, setCurrency }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
}
