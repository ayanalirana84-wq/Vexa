
import React, { useEffect, useRef } from 'react';
import type { Message } from '../types';
import ChatMessage from './ChatMessage';

interface ChatHistoryProps {
  messages: Message[];
  isLoading: boolean;
}

const ChatHistory: React.FC<ChatHistoryProps> = ({ messages, isLoading }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div ref={scrollRef} className="flex-grow p-4 md:p-6 overflow-y-auto">
      {messages.map((msg, index) => (
        <ChatMessage 
          key={msg.id} 
          message={msg} 
          isLoading={isLoading && index === messages.length - 1} 
        />
      ))}
       <div className="h-1"></div> {/* Spacer for bottom */}
    </div>
  );
};

export default ChatHistory;
