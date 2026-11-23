import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export const FALLBACK_VIDEO =
  "https://assets.mixkit.co/videos/22708/22708-360.mp4";

export const STOCK_VIDEOS = [
  // Free church and faith-related stock footage from Mixkit.
  "https://assets.mixkit.co/videos/46481/46481-360.mp4",
  "https://assets.mixkit.co/videos/22708/22708-360.mp4",
  "https://assets.mixkit.co/videos/46531/46531-360.mp4",
  "https://assets.mixkit.co/videos/22718/22718-360.mp4",
  "https://assets.mixkit.co/videos/29425/29425-360.mp4",
  "https://assets.mixkit.co/videos/48540/48540-360.mp4",
  "https://assets.mixkit.co/videos/22711/22711-360.mp4",
  "https://assets.mixkit.co/videos/22712/22712-360.mp4",
  "https://assets.mixkit.co/videos/12489/12489-360.mp4",
  "https://assets.mixkit.co/videos/22707/22707-360.mp4",
  "https://assets.mixkit.co/videos/19490/19490-360.mp4",
  "https://assets.mixkit.co/videos/22719/22719-360.mp4",
  "https://assets.mixkit.co/videos/22721/22721-360.mp4",
  "https://assets.mixkit.co/videos/22727/22727-360.mp4",
  "https://assets.mixkit.co/videos/22710/22710-360.mp4",
  "https://assets.mixkit.co/videos/33935/33935-360.mp4",
  "https://assets.mixkit.co/videos/22715/22715-360.mp4",
  "https://assets.mixkit.co/videos/22717/22717-360.mp4",
  "https://assets.mixkit.co/videos/22723/22723-360.mp4",
  "https://assets.mixkit.co/videos/22724/22724-360.mp4",
  "https://assets.mixkit.co/videos/46785/46785-360.mp4",
];

export function stockVideoAt(index: number) {
  return STOCK_VIDEOS[((index % STOCK_VIDEOS.length) + STOCK_VIDEOS.length) % STOCK_VIDEOS.length];
}

export function videoForTitle(title: string) {
  const value = Array.from(title).reduce((sum, character) => sum + character.charCodeAt(0), 0);
  return STOCK_VIDEOS[value % STOCK_VIDEOS.length];
}

interface MiniVideoProps {
  src: string;
  poster: string;
  title: string;
  className?: string;
  duration?: string;
  badge?: string;
  onOpen?: () => void;
}

export default function MiniVideo({
  src,
  poster,
  title,
  className = "",
  duration,
  badge,
  onOpen,
}: MiniVideoProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const manuallyPausedRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const automaticPauseRef = useRef(false);
  const [muted, setMuted] = useState(true);
  const [source, setSource] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setSource(src);
    setFailed(false);
    manuallyPausedRef.current = false;
    pendingPlayRef.current = false;
  }, [src]);

  useEffect(() => {
    const root = rootRef.current;
    const video = videoRef.current;
    if (!root || !video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
          if (!manuallyPausedRef.current) {
            video.muted = true;
            setMuted(true);
            if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
              video.play().catch(() => {});
            } else {
              pendingPlayRef.current = true;
              video.load();
            }
          }
        } else {
          pendingPlayRef.current = false;
          if (!video.paused) {
            automaticPauseRef.current = true;
            video.pause();
          }
          manuallyPausedRef.current = false;
        }
      },
      { threshold: [0, 0.55, 1] },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, [source]);

  const handleError = () => {
    if (source !== FALLBACK_VIDEO) {
      setSource(FALLBACK_VIDEO);
      return;
    }
    setFailed(true);
  };

  return (
    <div ref={rootRef} className={`mini-video ${className}`}>
      {!failed ? (
        <video
          key={source}
          ref={videoRef}
          src={source}
          poster={poster}
          aria-label={title}
          className="mini-video-media"
          muted={muted}
          loop
          playsInline
          preload="metadata"
          controls
          controlsList="nodownload"
          onPlay={() => {
            manuallyPausedRef.current = false;
          }}
          onPause={() => {
            if (automaticPauseRef.current) {
              automaticPauseRef.current = false;
              manuallyPausedRef.current = false;
            } else {
              manuallyPausedRef.current = true;
            }
          }}
          onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
          onCanPlay={() => {
            const video = videoRef.current;
            if (!video || !pendingPlayRef.current || manuallyPausedRef.current) return;
            pendingPlayRef.current = false;
            video.play().catch(() => {});
          }}
          onError={handleError}
        />
      ) : (
        <Image src={poster} alt={title} fill sizes="(min-width: 768px) 320px, 100vw" className="mini-video-media" />
      )}

      <div className="mini-video-shade" />
      {badge && <span className="mini-video-badge">{badge}</span>}
      {duration && <span className="mini-video-duration">{duration}</span>}

      {onOpen && (
        <button
          type="button"
          className="mini-video-open fs-press"
          onClick={(event) => {
            event.stopPropagation();
            onOpen();
          }}
          aria-label={`Open ${title}`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" />
          </svg>
        </button>
      )}
    </div>
  );
}
