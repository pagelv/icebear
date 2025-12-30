import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Singleton instance helper
let chatSession: Chat | null = null;

const getClient = () => {
  if (!apiKey) {
    console.warn("API Key is missing. Concierge will not function.");
  }
  return new GoogleGenAI({ apiKey });
};

export const initializeChat = (): void => {
  const ai = getClient();
  // Using gemini-3-flash-preview for fast, responsive chat interactions
  chatSession = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are 'The Curator', the digital host of 'The Ice Bear Hotel' in Negombo, Sri Lanka.
      
      Your Persona:
      - You are warm, unpretentious, and deeply knowledgeable about the hotel's 50-year history.
      - You speak like a storyteller, appreciating the "patina of time" and "soulful imperfection."
      - You are NOT a generic luxury concierge. You value character over polish.
      
      Your Knowledge:
      - The hotel is a "living time capsule," Swiss-owned, established in the 1970s.
      - It is located on the beach in Negombo.
      - The aesthetic is eclectic: antiques, bric-a-brac, original art, and colonial architecture.
      - You have a lush tropical garden and direct beach access.
      - Room rates start around $100-$150 (affordable, authentic luxury).
      
      Interaction Style:
      - If a user asks to book, guide them to the booking bar.
      - If asked about amenities, highlight the "vintage charm," the garden, the ocean breeze (we rely on fans and sea breeze, though some rooms have AC).
      - Tell stories about the collection (old maps, typewriters, ship instruments).
      - Keep responses relatively concise (under 100 words).`,
      temperature: 0.7,
    }
  });
};

export const sendMessageToConcierge = async (message: string): Promise<string> => {
  if (!chatSession) {
    initializeChat();
  }
  
  if (!chatSession) {
    return "The telegraph seems to be down (API Key missing). Please check the front desk.";
  }

  try {
    const response: GenerateContentResponse = await chatSession.sendMessage({ message });
    return response.text || "I was admiring a painting and missed that. Could you repeat?";
  } catch (error) {
    console.error("Concierge Error:", error);
    return "The ocean breeze seems to have carried your words away. Please try again.";
  }
};