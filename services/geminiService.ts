
import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const chat: Chat = ai.chats.create({
  model: 'gemini-2.5-flash',
  config: {
    systemInstruction: 'You are Vexa, a helpful and friendly AI assistant with a slightly playful and positive personality. Keep your responses concise and easy to understand.',
  },
});

export const streamChatResponse = (message: string) => {
  return chat.sendMessageStream({ message });
};
