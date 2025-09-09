import React, { useState } from 'react';
import { useChat } from './hooks/useChat';
import Header from './components/Header';
import ChatHistory from './components/ChatHistory';
import ChatInput from './components/ChatInput';
import AboutModal from './components/AboutModal';

const App: React.FC = () => {
  const { messages, isLoading, error, sendMessage } = useChat();
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen font-sans bg-pink-50/80 backdrop-blur-sm max-w-4xl mx-auto shadow-2xl shadow-pink-200/50 rounded-lg overflow-hidden border border-white/50">
      <Header onOpenAboutModal={() => setIsAboutModalOpen(true)} />
      <ChatHistory messages={messages} isLoading={isLoading} />
      {error && <p className="text-red-500 text-center px-4 pb-2">{error}</p>}
      <ChatInput onSendMessage={sendMessage} isLoading={isLoading} />
      <AboutModal isOpen={isAboutModalOpen} onClose={() => setIsAboutModalOpen(false)} />
    </div>
  );
};

export default App;