import { useAppContext } from "../context/AppContext";
import { translations, TranslationKey } from "../lib/translations";

export function useT() {
  const { languageCode } = useAppContext();
  const lang = translations[languageCode] || translations["en"];
  const base = translations["en"];
  return (key: TranslationKey): string => lang[key] ?? base[key] ?? key;
}
