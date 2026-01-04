// Open-source AI Chatbot using Llama, Mistral, or similar models

interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

interface ChatbotResponse {
  message: string;
  confidence: number;
  suggestions?: string[];
}

class AIChatbotService {
  private conversationHistory: ChatMessage[];
  private apiUrl: string;
  private knowledgeBase: Map<string, string>;

  constructor() {
    // Using Ollama (local AI) or HuggingFace Inference API
    // Can be switched to self-hosted Llama 2, Mistral, or GPT4All
    this.apiUrl = 'https://api-inference.huggingface.co/models/meta-llama/Llama-2-7b-chat-hf';
    this.conversationHistory = [];
    this.knowledgeBase = this.initializeKnowledgeBase();
  }

  // Initialize knowledge base with common questions
  private initializeKnowledgeBase(): Map<string, string> {
    const kb = new Map<string, string>();

    // Platform help
    kb.set('how to buy credits', 'You can buy credits from your Profile > Credits section. We support various payment methods including UPI, cards, and digital wallets.');
    kb.set('how to start call', 'Browse agents, select an agent, and click "Start Call". Make sure you have enough credits in your account.');
    kb.set('payment methods', 'We support UPI (India), credit/debit cards (Visa, Mastercard), PayPal, and regional payment methods like Alipay, WeChat Pay, GrabPay, and more.');
    kb.set('translation free', 'Yes! AI-powered translation is completely FREE for all users. Enable it in Settings > Translation to communicate in any language.');
    kb.set('become vip', 'Upgrade to VIP in Profile > VIP & Credits. VIP members get 4K video quality, exclusive agents, priority support, and more benefits.');
    kb.set('refund policy', 'Unused credits can be refunded within 30 days. Contact support for refund requests.');
    kb.set('technical support', 'For technical issues, visit Help & Support or contact us at support@sapphirechat.com');
    kb.set('account security', 'Enable 2FA in Profile > Security for enhanced account protection. We use end-to-end encryption for all calls.');
    kb.set('agent earnings', 'Agents earn credits from calls, gifts, and live streams. View your earnings in the Earnings Dashboard.');
    kb.set('gift system', 'Send virtual gifts to agents during calls or live streams. Browse our 3D Gift Store for various options.');

    return kb;
  }

  // Find relevant answer from knowledge base
  private findKnowledgeBaseAnswer(question: string): string | null {
    const lowerQuestion = question.toLowerCase();

    // Simple keyword matching (can be enhanced with embeddings)
    for (const [key, answer] of this.knowledgeBase.entries()) {
      if (lowerQuestion.includes(key)) {
        return answer;
      }
    }

    return null;
  }

  // Generate AI response
  async generateResponse(userMessage: string): Promise<ChatbotResponse> {
    // Add user message to history
    this.conversationHistory.push({
      role: 'user',
      content: userMessage,
      timestamp: new Date(),
    });

    // Check knowledge base first (faster)
    const kbAnswer = this.findKnowledgeBaseAnswer(userMessage);
    if (kbAnswer) {
      const response: ChatMessage = {
        role: 'assistant',
        content: kbAnswer,
        timestamp: new Date(),
      };
      this.conversationHistory.push(response);

      return {
        message: kbAnswer,
        confidence: 0.95,
        suggestions: this.getSuggestions(userMessage),
      };
    }

    try {
      // Call AI model (HuggingFace, Ollama, or local model)
      const systemPrompt = `You are a helpful customer support assistant for Sapphire Chat, a video calling platform. 
Be friendly, concise, and provide accurate information about credits, payments, video calls, AI translation, and VIP features.`;

      // Prepare conversation context
      const messages = [
        { role: 'system', content: systemPrompt },
        ...this.conversationHistory.slice(-5), // Last 5 messages for context
      ];

      // Simulate AI response (in production, call actual API)
      const aiResponse = await this.callAIModel(messages);

      const response: ChatMessage = {
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
      };
      this.conversationHistory.push(response);

      return {
        message: aiResponse,
        confidence: 0.85,
        suggestions: this.getSuggestions(userMessage),
      };
    } catch (error) {
      console.error('AI generation failed:', error);
      
      return {
        message: "I'm having trouble understanding. Could you please rephrase your question or contact our support team?",
        confidence: 0.5,
        suggestions: [
          'How to buy credits?',
          'Payment methods available?',
          'Is translation free?',
        ],
      };
    }
  }

  // Call AI model API
  private async callAIModel(messages: ChatMessage[]): Promise<string> {
    // Simulate API call (in production, use actual AI API)
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock response based on last message
    const lastMessage = messages[messages.length - 1].content.toLowerCase();

    if (lastMessage.includes('credit')) {
      return 'You can purchase credits from your Profile page. We offer packages starting from 100 credits ($10). Credits are used for video calls and never expire!';
    } else if (lastMessage.includes('payment')) {
      return 'We support multiple payment methods including UPI (India), credit/debit cards, PayPal, and regional options like Alipay and WeChat Pay. Your currency is automatically detected!';
    } else if (lastMessage.includes('call') || lastMessage.includes('video')) {
      return 'To start a call: 1) Browse agents, 2) Select an agent, 3) Click "Start Call". Make sure you have sufficient credits. Calls are charged per minute.';
    } else if (lastMessage.includes('translation') || lastMessage.includes('language')) {
      return 'Our AI translation is FREE for all users! Enable it in Settings > Translation. We support 20+ languages for both text chat and voice calls.';
    } else if (lastMessage.includes('vip')) {
      return 'VIP membership offers 4K video quality, exclusive agents, priority support, and unlimited gifts. Upgrade from Profile > VIP & Credits section.';
    } else {
      return 'I can help you with credits, payments, video calls, AI translation, and VIP features. What would you like to know?';
    }

    // In production, use actual AI API:
    /*
    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        inputs: messages.map(m => m.content).join('\n'),
        parameters: {
          max_length: 200,
          temperature: 0.7,
          top_p: 0.9,
        },
      }),
    });

    const data = await response.json();
    return data[0].generated_text;
    */
  }

  // Get suggested questions
  private getSuggestions(currentQuestion: string): string[] {
    const allSuggestions = [
      'How to buy credits?',
      'What payment methods are available?',
      'Is AI translation free?',
      'How to become a VIP member?',
      'How to start a video call?',
      'What are the call rates?',
      'How to send gifts?',
      'How to enable 2FA?',
      'Refund policy details?',
      'How do agents earn money?',
    ];

    // Return random 3 suggestions
    return allSuggestions
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
  }

  // Clear conversation
  clearConversation(): void {
    this.conversationHistory = [];
  }

  // Get conversation history
  getHistory(): ChatMessage[] {
    return this.conversationHistory;
  }

  // Quick actions
  getQuickActions(): { label: string; action: string }[] {
    return [
      { label: '💳 Buy Credits', action: 'show_credits' },
      { label: '🎁 View Gifts', action: 'show_gifts' },
      { label: '👑 Upgrade to VIP', action: 'show_vip' },
      { label: '🌐 Enable Translation', action: 'show_translation' },
      { label: '📞 Browse Agents', action: 'show_agents' },
      { label: '⚙️ Settings', action: 'show_settings' },
    ];
  }
}

// Singleton instance
export const aiChatbot = new AIChatbotService();

// Sentiment Analysis for better responses
export class SentimentAnalyzer {
  analyze(text: string): 'positive' | 'negative' | 'neutral' {
    const positiveWords = ['good', 'great', 'excellent', 'love', 'amazing', 'perfect', 'thanks', 'helpful'];
    const negativeWords = ['bad', 'terrible', 'hate', 'awful', 'problem', 'issue', 'error', 'not working'];

    const lowerText = text.toLowerCase();
    const positiveCount = positiveWords.filter(word => lowerText.includes(word)).length;
    const negativeCount = negativeWords.filter(word => lowerText.includes(word)).length;

    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
  }
}

export const sentimentAnalyzer = new SentimentAnalyzer();
