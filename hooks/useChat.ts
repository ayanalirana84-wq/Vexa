import { useState, useCallback } from 'react';
import { streamChatResponse } from '../services/geminiService';
import type { Message } from '../types';
import type { GenerateContentResponse } from '@google/genai';


export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: `ai-initial-${Date.now()}`,
      text: "Hi there! I'm Vexa, your friendly AI assistant. How can I brighten your day? ✨",
      sender: 'ai',
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      text,
      sender: 'user',
    };

    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsLoading(true);
    setError(null);

    const aiMessageId = `ai-${Date.now()}`;
    // Add a placeholder for the AI response
    setMessages((prevMessages) => [
      ...prevMessages,
      { id: aiMessageId, text: '', sender: 'ai' },
    ]);

    try {
      const stream = await streamChatResponse(text);
      let accumulatedText = '';

      for await (const chunk of stream) {
        const chunkText = chunk.text;
        accumulatedText += chunkText;
        setMessages((prevMessages) =>
          prevMessages.map((msg) =>
            msg.id === aiMessageId ? { ...msg, text: accumulatedText } : msg
          )
        );
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(errorMessage);
       setMessages((prevMessages) =>
          prevMessages.map((msg) =>
            msg.id === aiMessageId ? { ...msg, text: `Sorry, I ran into an error: ${errorMessage}` } : msg
          )
        );
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { messages, isLoading, error, sendMessage };
};