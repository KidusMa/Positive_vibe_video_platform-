import React, { useState, useEffect, useRef } from 'react';
import { generateAutoReply } from '../services/geminiService';
import { CURRENT_USER, ArrowLeftIcon, SendIcon, SparklesIcon } from '../constants';
import type { ChatConversation } from '../types';

interface ChatScreenProps {
  chat: ChatConversation;
  onBack: () => void;
  onSendMessage: (messageText: string) => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ chat, onBack, onSendMessage }) => {
  const [newMessage, setNewMessage] = useState('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat.messages]);

  const handleAiReply = async () => {
    setIsLoadingAi(true);
    setError(null);
    try {
      const reply = await generateAutoReply(chat, CURRENT_USER);
      setNewMessage(reply);
    } catch (apiError) {
      setError('Could not generate AI reply.');
    } finally {
      setIsLoadingAi(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    onSendMessage(newMessage);
    setNewMessage('');
  };

  return (
    <div className="absolute inset-0 bg-zinc-900 text-white flex flex-col z-30 animate-slide-in">
      <header className="p-3 border-b border-zinc-700 flex items-center space-x-3 flex-shrink-0">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-zinc-700">
          <ArrowLeftIcon className="w-6 h-6" />
        </button>
        <img src={chat.user.avatarUrl} alt={chat.user.username} className="w-10 h-10 rounded-full" />
        <h2 className="font-bold text-lg">{chat.user.username}</h2>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chat.messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`flex items-end gap-2 ${msg.sender.username === CURRENT_USER.username ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender.username !== CURRENT_USER.username && (
              <img src={msg.sender.avatarUrl} alt={msg.sender.username} className="w-7 h-7 rounded-full self-start" />
            )}
            <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${msg.sender.username === CURRENT_USER.username ? 'bg-pink-600 rounded-br-none' : 'bg-zinc-700 rounded-bl-none'}`}>
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-3 border-t border-zinc-700">
        {error && <p className="text-red-400 text-xs text-center mb-2">{error}</p>}
        <form onSubmit={handleSubmit} className="flex items-center space-x-2">
          <button 
            type="button" 
            onClick={handleAiReply} 
            disabled={isLoadingAi}
            className="p-2 rounded-full hover:bg-zinc-700 disabled:opacity-50"
            aria-label="Generate AI Reply"
          >
            {isLoadingAi ? (
              <div className="w-6 h-6 border-2 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <SparklesIcon className="w-6 h-6 text-pink-500" />
            )}
          </button>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-zinc-700 rounded-full px-4 py-2.5 text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <button
            type="submit"
            className="bg-pink-600 rounded-full p-3 disabled:bg-pink-800 disabled:cursor-not-allowed hover:bg-pink-500 transition-colors"
            disabled={!newMessage.trim()}
          >
            <SendIcon className="w-5 h-5 text-white" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatScreen;