import React from 'react';
import type { ChatConversation } from '../types';
import { CloseIcon } from '../constants';

interface MessagesScreenProps {
  conversations: ChatConversation[];
  onOpenChat: (chatId: number) => void;
  onClose: () => void;
}

const MessagesScreen: React.FC<MessagesScreenProps> = ({ conversations, onOpenChat, onClose }) => {
  return (
    <div className="absolute inset-0 bg-zinc-900 text-white flex flex-col z-20 animate-slide-in">
      <header className="p-4 border-b border-zinc-700 flex justify-between items-center flex-shrink-0">
        <h1 className="text-xl font-bold">Messages</h1>
        <button onClick={onClose} className="p-2 rounded-full hover:bg-zinc-700">
          <CloseIcon className="w-6 h-6" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto">
        {conversations.map((convo) => {
          const lastMessage = convo.messages[convo.messages.length - 1];
          return (
            <div 
              key={convo.id} 
              className="flex items-center p-4 space-x-4 border-b border-zinc-800 cursor-pointer hover:bg-zinc-800"
              onClick={() => onOpenChat(convo.id)}
            >
              <img src={convo.user.avatarUrl} alt={convo.user.username} className="w-14 h-14 rounded-full" />
              <div className="flex-1 overflow-hidden">
                <p className="font-bold truncate">{convo.user.username}</p>
                <p className="text-sm text-zinc-400 truncate">
                  {lastMessage ? lastMessage.text : 'No messages yet.'}
                </p>
              </div>
              <span className="text-xs text-zinc-500 self-start">{lastMessage?.timestamp}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MessagesScreen;