import React, { useState, useRef, useEffect, useCallback } from 'react';
import VideoPlayer from './VideoPlayer';
import VideoOverlay from './VideoOverlay';
import CommentSection from './CommentSection';
import { useFaceRecognition } from '../hooks/useFaceRecognition';
import type { Video } from '../types';

interface VideoFeedProps {
  videos: Video[];
  onUpdateComments: (videoId: number, newComments: Video['comments']) => void;
  onMessageClick: () => void;
  onToggleLike: (videoId: number) => void;
}

const VideoFeed: React.FC<VideoFeedProps> = ({ videos, onUpdateComments, onMessageClick, onToggleLike }) => {
  const [activeVideoId, setActiveVideoId] = useState<number | null>(videos.length > 0 ? videos[0].id : null);
  const [commentingVideo, setCommentingVideo] = useState<Video | null>(null);

  const observer = useRef<IntersectionObserver | null>(null);
  const videoRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const cameraVideoRef = useRef<HTMLVideoElement>(null);

  const handleLaughter = useCallback(() => {
    if (activeVideoId) {
        const activeVideo = videos.find(v => v.id === activeVideoId);
        if (activeVideo && !activeVideo.isLiked) {
            onToggleLike(activeVideoId);
        }
    }
  }, [activeVideoId, videos, onToggleLike]);

  const { isFacialRecOn, toggleFacialRec, isInitializing, recognitionError } = useFaceRecognition({
    cameraVideoRef,
    onLaughterDetected: handleLaughter,
  });

  const handleIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const videoId = parseInt(entry.target.getAttribute('data-video-id') || '0', 10);
        setActiveVideoId(videoId);
      }
    });
  }, []);

  useEffect(() => {
    observer.current = new IntersectionObserver(handleIntersection, {
      root: null,
      rootMargin: '0px',
      threshold: 0.6,
    });

    const currentRefs = videoRefs.current;
    currentRefs.forEach(videoElement => {
      if (videoElement) {
        observer.current?.observe(videoElement);
      }
    });
    
    if (videos.length > 0 && !activeVideoId) {
        setActiveVideoId(videos[0].id);
    }

    return () => {
      observer.current?.disconnect();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videos, handleIntersection]);

  const setVideoRef = (id: number, element: HTMLDivElement | null) => {
    if (element) {
      videoRefs.current.set(id, element);
    } else {
      videoRefs.current.delete(id);
    }
  };
  
  return (
    <>
      <video ref={cameraVideoRef} muted playsInline className="hidden" />
      {recognitionError && <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-red-500 text-white text-xs px-2 py-1 rounded z-20 shadow-lg">{recognitionError}</div>}
      {isInitializing && <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-xs px-2 py-1 rounded z-20 shadow-lg">Initializing AI...</div>}

      <div className="relative h-full w-full snap-y snap-mandatory overflow-y-scroll">
        {videos.map((video) => (
          <div
            key={video.id}
            ref={(el) => setVideoRef(video.id, el) }
            data-video-id={video.id}
            className="relative h-full w-full snap-start flex-shrink-0"
          >
            <VideoPlayer
              src={video.videoUrl}
              isPlaying={activeVideoId === video.id}
            />
            <VideoOverlay
              video={video}
              onCommentClick={() => setCommentingVideo(video)}
              onMessageClick={onMessageClick}
              onToggleLike={() => onToggleLike(video.id)}
              isLiked={video.isLiked}
              isFacialRecOn={isFacialRecOn}
              onToggleFacialRec={toggleFacialRec}
            />
          </div>
        ))}
      </div>
      {commentingVideo && (
        <CommentSection
          video={commentingVideo}
          onClose={() => setCommentingVideo(null)}
          onUpdateComments={(newComments) => onUpdateComments(commentingVideo.id, newComments)}
        />
      )}
    </>
  );
};

export default VideoFeed;