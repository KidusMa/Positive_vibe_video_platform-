import React from 'react';
import type { Video, User, ChatConversation } from './types';

export const CURRENT_USER: User = {
  username: '@currentUser',
  avatarUrl: 'https://picsum.photos/id/1/100/100',
};

export const MOCK_VIDEOS: Video[] = [
  {
    id: 1,
    user: { username: '@naturelover', avatarUrl: 'https://picsum.photos/id/1015/100/100' },
    videoUrl: 'https://videos.pexels.com/video-files/3840441/3840441-hd.mp4',
    caption: 'Chasing sunsets and ocean breezes. 🌅 #beachlife #positivevibes',
    likes: 1234,
    isLiked: false,
    comments: [
      { id: 1, user: { username: '@sunnydays', avatarUrl: 'https://picsum.photos/id/1025/100/100' }, text: 'So beautiful and relaxing!', timestamp: '2h ago' },
      { id: 2, user: { username: '@travelbug', avatarUrl: 'https://picsum.photos/id/1027/100/100' }, text: 'This looks like paradise!', timestamp: '1h ago' },
    ],
  },
  {
    id: 2,
    user: { username: '@cityexplorer', avatarUrl: 'https://picsum.photos/id/237/100/100' },
    videoUrl: 'https://videos.pexels.com/video-files/5496464/5496464-hd.mp4',
    caption: 'The vibrant energy of the city at night. ✨ #citylights #explore',
    likes: 5678,
    isLiked: false,
    comments: [
       { id: 1, user: { username: '@nightowl', avatarUrl: 'https://picsum.photos/id/305/100/100' }, text: 'Amazing shots! The colors are incredible.', timestamp: '5h ago' },
    ],
  },
  {
    id: 3,
    user: { username: '@cozyhome', avatarUrl: 'https://picsum.photos/id/433/100/100' },
    videoUrl: 'https://videos.pexels.com/video-files/4784405/4784405-hd.mp4',
    caption: 'Starting the day with a perfect cup of coffee. ☕️ #goodmorning',
    likes: 2468,
    isLiked: false,
    comments: [
      { id: 1, user: { username: '@caffeinequeen', avatarUrl: 'https://picsum.photos/id/553/100/100' }, text: 'That looks so delicious!', timestamp: '30m ago' },
      { id: 2, user: { username: '@foodie', avatarUrl: 'https://picsum.photos/id/555/100/100' }, text: 'I need this recipe!', timestamp: '15m ago' },
    ],
  },
   {
    id: 4,
    user: { username: '@petpals', avatarUrl: 'https://picsum.photos/id/1062/100/100' },
    videoUrl: 'https://videos.pexels.com/video-files/6816863/6816863-hd.mp4',
    caption: 'Just a cat enjoying a peaceful nap. 😴 #catsofapp #cute',
    likes: 9876,
    isLiked: false,
    comments: [
      { id: 1, user: { username: '@catperson', avatarUrl: 'https://picsum.photos/id/1074/100/100' }, text: 'What a gorgeous cat!', timestamp: '1d ago' },
    ],
  },
];

export const MOCK_CONVERSATIONS: ChatConversation[] = [
  {
    id: 1,
    user: MOCK_VIDEOS[0].user,
    messages: [
      { id: 1, sender: MOCK_VIDEOS[0].user, text: 'Hey, I saw you liked my sunset video! Thanks so much!', timestamp: '3h ago' },
      { id: 2, sender: CURRENT_USER, text: 'Of course! It was absolutely stunning. Made my day!', timestamp: '3h ago' },
      { id: 3, sender: MOCK_VIDEOS[0].user, text: 'That means a lot! I am glad you enjoyed it.', timestamp: '2h ago' },
    ]
  },
  {
    id: 2,
    user: MOCK_VIDEOS[2].user,
    messages: [
      { id: 1, sender: MOCK_VIDEOS[2].user, text: 'Did you get a chance to try that coffee recipe?', timestamp: '1d ago' },
    ]
  }
];

export const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);

export const CommentIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
  </svg>
);

export const ShareIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
  </svg>
);

export const MessageIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
  </svg>
);

export const FaceSmileIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-5-6c.78 2.34 2.72 4 5 4s4.22-1.66 5-4H7zm-1-4c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm8 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
  </svg>
);

export const PlayIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 5v14l11-7z"/>
  </svg>
);

export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
  </svg>
);

export const SendIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
  </svg>
);

export const ArrowLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
  </svg>
);

export const SparklesIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2.69l.94 2.06L15 6l-2.06.94L12 9l-.94-2.06L9 6l2.06-.94zm-8 7.37l.94 2.06L7 13l-2.06.94L4 15l-.94-2.06L1 12l2.06-.94zm15 0l.94 2.06L21 13l-2.06.94L18 15l-.94-2.06L15 12l2.06-.94z"/>
  </svg>
);