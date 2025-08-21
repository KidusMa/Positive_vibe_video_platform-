import React from 'react';
import { HeartIcon, CommentIcon, ShareIcon, MessageIcon, FaceSmileIcon } from '../constants';
import type { Video } from '../types';

interface VideoOverlayProps {
  video: Video;
  onCommentClick: () => void;
  onMessageClick: () => void;
  onToggleLike: () => void;
  isLiked: boolean;
  isFacialRecOn: boolean;
  onToggleFacialRec: () => void;
}

const VideoOverlay: React.FC<VideoOverlayProps> = ({ video, onCommentClick, onMessageClick, onToggleLike, isLiked, isFacialRecOn, onToggleFacialRec }) => {
  const { user, caption, likes, comments } = video;

  const formatCount = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'm';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num.toString();
  };

  return (
    <div className="absolute inset-0 p-4 flex flex-col justify-end text-white bg-gradient-to-t from-black/60 to-transparent">
      <div className="flex justify-between items-end">
        {/* Left side: User info and caption */}
        <div className="flex-1 space-y-2 mr-4">
          <div className="flex items-center space-x-2">
            <img src={user.avatarUrl} alt={user.username} className="w-10 h-10 rounded-full border-2 border-white" />
            <span className="font-bold">{user.username}</span>
          </div>
          <p className="text-sm">{caption}</p>
        </div>

        {/* Right side: Action buttons */}
        <div className="flex flex-col items-center space-y-6">
          <button onClick={onToggleLike} className="flex flex-col items-center text-white">
            <div className="bg-black/40 p-3 rounded-full">
                <HeartIcon className={`w-8 h-8 transition-colors ${isLiked ? 'text-pink-500' : 'text-white'}`}/>
            </div>
            <span className="text-sm font-semibold">{formatCount(likes)}</span>
          </button>
          <button onClick={onCommentClick} className="flex flex-col items-center text-white">
            <div className="bg-black/40 p-3 rounded-full">
                <CommentIcon className="w-8 h-8" />
            </div>
            <span className="text-sm font-semibold">{formatCount(comments.length)}</span>
          </button>
          <button onClick={onMessageClick} className="flex flex-col items-center text-white">
            <div className="bg-black/40 p-3 rounded-full">
                <MessageIcon className="w-8 h-8" />
            </div>
             <span className="text-sm font-semibold">Messages</span>
          </button>
          <button onClick={onToggleFacialRec} className="flex flex-col items-center text-white">
            <div className="bg-black/40 p-3 rounded-full">
                <FaceSmileIcon className={`w-8 h-8 transition-colors ${isFacialRecOn ? 'text-blue-400' : 'text-white'}`} />
            </div>
            <span className="text-sm font-semibold">Auto-Like</span>
          </button>
          <button className="flex flex-col items-center text-white">
            <div className="bg-black/40 p-3 rounded-full">
                <ShareIcon className="w-8 h-8" />
            </div>
            <span className="text-sm font-semibold">Share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoOverlay;