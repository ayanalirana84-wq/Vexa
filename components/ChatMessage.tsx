import React from 'react';
import type { Message } from '../types';
import LoadingIndicator from './LoadingIndicator';

interface ChatMessageProps {
  message: Message;
  isLoading: boolean;
}

const VexaLogo: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.312l-4.12 3.535 1.217 5.273c.279 1.211-.976 2.134-2.09 1.544l-4.763-2.78-4.763 2.78c-1.114.59-2.37-.333-2.09-1.544l1.217-5.273-4.12-3.535c-.887-.767-.415-2.219.749-2.312l5.404-.434 2.082-5.006z" clipRule="evenodd" />
  </svg>
);


const VexaAvatar: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center shadow-lg ${className}`}>
    <VexaLogo className="w-6 h-6 text-white" />
  </div>
);


const UserIcon: React.FC<{ className?: string }> = ({ className }) => (
    <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-md ${className}`}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-rose-400">
          <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clipRule="evenodd" />
        </svg>
    </div>
);

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isLoading }) => {
  const isUser = message.sender === 'user';
  const isEmptyAiMessage = !isUser && message.text === '';

  // Use popIn for AI messages and fadeIn for user messages
  const animationClass = isUser ? 'animate-fadeIn' : 'animate-popIn';

  return (
    <div className={`flex items-start gap-3 my-4 ${isUser ? 'justify-end' : 'justify-start'} ${animationClass}`}>
      {!isUser && <VexaAvatar />}
      <div 
        className={`max-w-md lg:max-w-lg px-4 py-3 rounded-2xl shadow-lg transition-all duration-300 ${
          isUser 
            ? 'bg-gradient-to-br from-pink-500 to-rose-500 text-white rounded-br-none' 
            : 'bg-white/80 backdrop-blur-sm text-gray-800 rounded-bl-none border border-pink-100/50'
        }`}
      >
        {isEmptyAiMessage && isLoading ? <LoadingIndicator /> : <p className="whitespace-pre-wrap">{message.text}</p>}
      </div>
      {isUser && <UserIcon />}
    </div>
  );
};

export default ChatMessage;