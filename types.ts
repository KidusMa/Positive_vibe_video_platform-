export interface User {
  username: string;
  avatarUrl: string;
}

export interface Comment {
  id: number;
  user: User;
  text: string;
  timestamp: string;
}

export interface Video {
  id: number;
  user: User;
  videoUrl: string;
  caption: string;
  likes: number;
  comments: Comment[];
  isLiked: boolean;
}

export interface Message {
  id: number;
  sender: User;
  text: string;
  timestamp: string;
}

export interface ChatConversation {
  id: number;
  user: User;
  messages: Message[];
}