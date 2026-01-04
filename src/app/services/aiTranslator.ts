// Open-source AI Translation Service using LibreTranslate or similar

interface TranslationRequest {
  text: string;
  sourceLanguage: string;
  targetLanguage: string;
}

interface TranslationResponse {
  translatedText: string;
  detectedLanguage?: string;
  confidence?: number;
}

class AITranslatorService {
  private apiUrl: string;
  private cache: Map<string, string>;

  constructor() {
    // LibreTranslate open-source API (can be self-hosted)
    // Alternative: Argos Translate, OpenNMT, Marian NMT
    this.apiUrl = 'https://libretranslate.com/translate'; // Free tier or self-hosted
    this.cache = new Map();
  }

  // Generate cache key
  private getCacheKey(text: string, source: string, target: string): string {
    return `${source}-${target}-${text}`;
  }

  // Detect language
  async detectLanguage(text: string): Promise<string> {
    try {
      const response = await fetch(`${this.apiUrl}/detect`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ q: text }),
      });

      const data = await response.json();
      return data[0]?.language || 'en';
    } catch (error) {
      console.error('Language detection failed:', error);
      return 'en';
    }
  }

  // Translate text
  async translate(request: TranslationRequest): Promise<TranslationResponse> {
    const { text, sourceLanguage, targetLanguage } = request;

    // Return original if same language
    if (sourceLanguage === targetLanguage) {
      return { translatedText: text };
    }

    // Check cache first
    const cacheKey = this.getCacheKey(text, sourceLanguage, targetLanguage);
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return { translatedText: cached };
    }

    try {
      // Call LibreTranslate API
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          q: text,
          source: sourceLanguage,
          target: targetLanguage,
          format: 'text',
        }),
      });

      const data = await response.json();
      const translatedText = data.translatedText || text;

      // Cache the result
      this.cache.set(cacheKey, translatedText);

      return {
        translatedText,
        detectedLanguage: sourceLanguage,
        confidence: 0.95,
      };
    } catch (error) {
      console.error('Translation failed:', error);
      
      // Fallback: Return original text with indicator
      return {
        translatedText: `[Translation unavailable] ${text}`,
        confidence: 0,
      };
    }
  }

  // Batch translate multiple texts
  async translateBatch(
    texts: string[],
    sourceLanguage: string,
    targetLanguage: string
  ): Promise<string[]> {
    const promises = texts.map(text =>
      this.translate({ text, sourceLanguage, targetLanguage })
    );

    const results = await Promise.all(promises);
    return results.map(r => r.translatedText);
  }

  // Real-time translation with debouncing
  async translateRealTime(
    text: string,
    sourceLanguage: string,
    targetLanguage: string,
    callback: (translated: string) => void
  ): Promise<void> {
    // Simulate real-time translation (in production, use WebSocket)
    const words = text.split(' ');
    let translated = '';

    for (let i = 0; i < words.length; i++) {
      const chunk = words.slice(0, i + 1).join(' ');
      const result = await this.translate({
        text: chunk,
        sourceLanguage,
        targetLanguage,
      });

      translated = result.translatedText;
      callback(translated);

      // Small delay to simulate streaming
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  // Clear cache
  clearCache(): void {
    this.cache.clear();
  }

  // Get supported languages
  async getSupportedLanguages(): Promise<string[]> {
    try {
      const response = await fetch(`${this.apiUrl}/languages`);
      const languages = await response.json();
      return languages.map((lang: any) => lang.code);
    } catch (error) {
      console.error('Failed to fetch languages:', error);
      return ['en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ja', 'ko', 'zh', 'ar', 'hi'];
    }
  }
}

// Singleton instance
export const aiTranslator = new AITranslatorService();

// Voice Translation using Web Speech API
export class VoiceTranslator {
  private recognition: any;
  private synthesis: SpeechSynthesis;

  constructor() {
    // @ts-ignore - Web Speech API
    this.recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    this.synthesis = window.speechSynthesis;
    
    this.recognition.continuous = true;
    this.recognition.interimResults = true;
  }

  // Start voice recognition
  startListening(
    language: string,
    onResult: (text: string) => void,
    onInterim?: (text: string) => void
  ): void {
    this.recognition.lang = language;

    this.recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0].transcript)
        .join('');

      if (event.results[event.results.length - 1].isFinal) {
        onResult(transcript);
      } else if (onInterim) {
        onInterim(transcript);
      }
    };

    this.recognition.start();
  }

  // Stop listening
  stopListening(): void {
    this.recognition.stop();
  }

  // Speak translated text
  speak(text: string, language: string): void {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    this.synthesis.speak(utterance);
  }

  // Cancel speaking
  stopSpeaking(): void {
    this.synthesis.cancel();
  }
}

export const voiceTranslator = new VoiceTranslator();
