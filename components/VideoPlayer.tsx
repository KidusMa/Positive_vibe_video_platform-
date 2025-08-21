
import React, { useRef, useEffect, useState } from 'react';
import { PlayIcon } from '../constants';

interface VideoPlayerProps {
  src: string;
  isPlaying: boolean;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, isPlaying }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(error => console.error("Video play failed:", error));
        setIsPaused(false);
      } else {
        videoRef.current.pause();
        setIsPaused(true);
      }
    }
  }, [isPlaying]);

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPaused(false);
      } else {
        videoRef.current.pause();
        setIsPaused(true);
      }
    }
  };

  return (
    <div className="relative h-full w-full bg-black">
      <video
        ref={videoRef}
        src={src}
        loop
        muted
        playsInline
        className="h-full w-full object-cover"
        onClick={handleVideoClick}
      />
      <div 
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isPaused && isPlaying ? 'opacity-70' : 'opacity-0'}`}
        onClick={handleVideoClick}
      >
        <PlayIcon className="w-24 h-24 text-white" />
      </div>
    </div>
  );
};

export default VideoPlayer;
