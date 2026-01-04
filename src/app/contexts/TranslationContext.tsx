import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'sonner';

interface TranslationContextType {
  isEnabled: boolean;
  sourceLanguage: string;
  targetLanguage: string;
  availableLanguages: Language[];
  toggleTranslation: () => void;
  setSourceLanguage: (lang: string) => void;
  setTargetLanguage: (lang: string) => void;
  translateText: (text: string) => Promise<string>;
  translateInRealTime: boolean;
  setTranslateInRealTime: (enabled: boolean) => void;
}

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

const AVAILABLE_LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', flag: '🇳🇱' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', flag: '🇸🇪' },
];

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [isEnabled, setIsEnabled] = useState(false);
  const [sourceLanguage, setSourceLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('en');
  const [translateInRealTime, setTranslateInRealTime] = useState(true);

  // Auto-detect user language
  useEffect(() => {
    const browserLang = navigator.language.split('-')[0];
    const supportedLang = AVAILABLE_LANGUAGES.find(l => l.code === browserLang);
    if (supportedLang) {
      setTargetLanguage(browserLang);
    }
  }, []);

  const toggleTranslation = () => {
    setIsEnabled(prev => {
      const newState = !prev;
      if (newState) {
        toast.success('AI Translation Enabled (FREE for users)', {
          description: 'Messages will be automatically translated',
        });
      } else {
        toast.info('AI Translation Disabled');
      }
      return newState;
    });
  };

  // Simulated AI translation (in production, this would call an API like Google Translate, DeepL, etc.)
  const translateText = async (text: string): Promise<string> => {
    if (!isEnabled || sourceLanguage === targetLanguage) {
      return text;
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 300));

    // In production, call actual translation API:
    // const response = await fetch('/api/translate', {
    //   method: 'POST',
    //   body: JSON.stringify({ text, source: sourceLanguage, target: targetLanguage })
    // });
    // return response.json();

    // For demo, add translation indicator
    const targetLang = AVAILABLE_LANGUAGES.find(l => l.code === targetLanguage);
    return `${targetLang?.flag} [Translated to ${targetLang?.name}] ${text}`;
  };

  return (
    <TranslationContext.Provider
      value={{
        isEnabled,
        sourceLanguage,
        targetLanguage,
        availableLanguages: AVAILABLE_LANGUAGES,
        toggleTranslation,
        setSourceLanguage,
        setTargetLanguage,
        translateText,
        translateInRealTime,
        setTranslateInRealTime,
      }}
    >
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within TranslationProvider');
  }
  return context;
}
