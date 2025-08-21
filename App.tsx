import React, { useState } from 'react';
import VideoFeed from './components/VideoFeed';
import MessagesScreen from './components/MessagesScreen';
import ChatScreen from './components/ChatScreen';
import { MOCK_VIDEOS, MOCK_CONVERSATIONS, CURRENT_USER } from './constants';
import type { Video, ChatConversation, Message } from './types';

const App: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>(MOCK_VIDEOS);
  const [conversations, setConversations] = useState<ChatConversation[]>(MOCK_CONVERSATIONS);
  const [view, setView] = useState<'feed' | 'messages' | 'chat'>('feed');
  const [activeChatId, setActiveChatId] = useState<number | null>(null);

  const handleUpdateComments = (videoId: number, newComments: Video['comments']) => {
    setVideos(prevVideos => 
      prevVideos.map(video => 
        video.id === videoId ? { ...video, comments: newComments } : video
      )
    );
  };

  const handleToggleLike = (videoId: number) => {
    setVideos(prevVideos =>
      prevVideos.map(video =>
        video.id === videoId
          ? { ...video, isLiked: !video.isLiked, likes: video.isLiked ? video.likes - 1 : video.likes + 1 }
          : video
      )
    );
  };

  const handleSendMessage = (chatId: number, messageText: string) => {
    const newMessage: Message = {
      id: Date.now(),
      sender: CURRENT_USER,
      text: messageText,
      timestamp: 'Just now',
    };

    setConversations(prev => 
      prev.map(convo => 
        convo.id === chatId 
        ? { ...convo, messages: [...convo.messages, newMessage] } 
        : convo
      )
    );
  };
  
  const handleOpenChat = (chatId: number) => {
    setActiveChatId(chatId);
    setView('chat');
  };

  const activeChat = conversations.find(c => c.id === activeChatId);

  return (
    <div className="h-screen w-screen bg-black flex justify-center">
      <div className="relative h-full w-full max-w-md bg-zinc-900 overflow-hidden rounded-lg shadow-2xl">
        <header className={`absolute top-0 left-0 right-0 z-10 p-4 text-white text-xl font-bold text-center bg-gradient-to-b from-black/50 to-transparent transition-opacity duration-300 ${view !== 'feed' ? 'opacity-0' : 'opacity-100'}`}>
          PositiveVibes
        </header>
        
        {view === 'feed' && (
          <VideoFeed 
            videos={videos} 
            onUpdateComments={handleUpdateComments} 
            onMessageClick={() => setView('messages')}
            onToggleLike={handleToggleLike}
          />
        )}
        
        {view === 'messages' && (
          <MessagesScreen 
            conversations={conversations}
            onOpenChat={handleOpenChat}
            onClose={() => setView('feed')}
          />
        )}

        {view === 'chat' && activeChat && (
          <ChatScreen 
            chat={activeChat}
            onBack={() => setView('messages')}
            onSendMessage={(messageText) => handleSendMessage(activeChat.id, messageText)}
          />
        )}

      </div>
    </div>
  );
};

export default App;