import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import translations, { type Language, type Translations } from "./i18n";

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const I18nContext = createContext<I18nContextType>({
  language: "en",
  setLanguage: () => {},
  t: translations.en,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("secretspin-lang");
    return (saved as Language) || "en";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("secretspin-lang", lang);
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <I18nContext.Provider
      value={{ language, setLanguage, t: translations[language] }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

export const LANGUAGE_OPTIONS: {
  value: Language;
  label: string;
  nativeLabel: string;
}[] = [
  { value: "en", label: "English", nativeLabel: "EN" },
  { value: "hi", label: "Hindi", nativeLabel: "हि" },
  { value: "bn", label: "Bengali", nativeLabel: "বা" },
  { value: "ta", label: "Tamil", nativeLabel: "த" },
  { value: "te", label: "Telugu", nativeLabel: "తె" },
];
