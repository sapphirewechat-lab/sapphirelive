import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations } from '../locales';

type Language = 'en' | 'es' | 'fr' | 'de' | 'it' | 'pt' | 'ru' | 'ja' | 'ko' | 'zh' | 'ar' | 'hi' | 'bn' | 'id' | 'vi' | 'th' | 'tr';

interface LocalizationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  availableLanguages: { code: Language; name: string; nativeName: string; flag: string; }[];
  isRTL: boolean;
}

const LocalizationContext = createContext<LocalizationContextType | undefined>(undefined);

export const SUPPORTED_LANGUAGES = [
  { code: 'en' as Language, name: 'English', nativeName: 'English', flag: '🇺🇸', rtl: false },
  { code: 'es' as Language, name: 'Spanish', nativeName: 'Español', flag: '🇪🇸', rtl: false },
  { code: 'fr' as Language, name: 'French', nativeName: 'Français', flag: '🇫🇷', rtl: false },
  { code: 'de' as Language, name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', rtl: false },
  { code: 'it' as Language, name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹', rtl: false },
  { code: 'pt' as Language, name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹', rtl: false },
  { code: 'ru' as Language, name: 'Russian', nativeName: 'Русский', flag: '🇷🇺', rtl: false },
  { code: 'ja' as Language, name: 'Japanese', nativeName: '日本語', flag: '🇯🇵', rtl: false },
  { code: 'ko' as Language, name: 'Korean', nativeName: '한국어', flag: '🇰🇷', rtl: false },
  { code: 'zh' as Language, name: 'Chinese', nativeName: '中文', flag: '🇨🇳', rtl: false },
  { code: 'ar' as Language, name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', rtl: true },
  { code: 'hi' as Language, name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', rtl: false },
  { code: 'bn' as Language, name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩', rtl: false },
  { code: 'id' as Language, name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩', rtl: false },
  { code: 'vi' as Language, name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳', rtl: false },
  { code: 'th' as Language, name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭', rtl: false },
  { code: 'tr' as Language, name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷', rtl: false },
];

export function LocalizationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  // Auto-detect user's language on mount
  useEffect(() => {
    const detectLanguage = () => {
      // Try to get from localStorage first
      const savedLang = localStorage.getItem('preferredLanguage') as Language;
      if (savedLang && SUPPORTED_LANGUAGES.find(l => l.code === savedLang)) {
        setLanguageState(savedLang);
        return;
      }

      // Detect from browser
      const browserLang = navigator.language.split('-')[0] as Language;
      const supportedLang = SUPPORTED_LANGUAGES.find(l => l.code === browserLang);
      
      if (supportedLang) {
        setLanguageState(browserLang);
      } else {
        // Fallback to English
        setLanguageState('en');
      }
    };

    detectLanguage();
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('preferredLanguage', lang);
    
    // Update document direction for RTL languages
    const langConfig = SUPPORTED_LANGUAGES.find(l => l.code === lang);
    document.documentElement.dir = langConfig?.rtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  // Translation function with parameter substitution
  const t = (key: string, params?: Record<string, string | number>): string => {
    const keys = key.split('.');
    let value: any = translations[language];
    
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        // Fallback to English if translation not found
        value = translations.en;
        for (const fallbackKey of keys) {
          value = value?.[fallbackKey];
        }
        break;
      }
    }

    let result = value || key;

    // Replace parameters
    if (params && typeof result === 'string') {
      Object.entries(params).forEach(([param, val]) => {
        result = result.replace(`{${param}}`, String(val));
      });
    }

    return result;
  };

  const currentLang = SUPPORTED_LANGUAGES.find(l => l.code === language);
  const isRTL = currentLang?.rtl || false;

  return (
    <LocalizationContext.Provider
      value={{
        language,
        setLanguage,
        t,
        availableLanguages: SUPPORTED_LANGUAGES,
        isRTL,
      }}
    >
      {children}
    </LocalizationContext.Provider>
  );
}

export function useLocalization() {
  const context = useContext(LocalizationContext);
  if (!context) {
    throw new Error('useLocalization must be used within LocalizationProvider');
  }
  return context;
}
