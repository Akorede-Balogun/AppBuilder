import { useEffect, useRef, useState } from "react";

export const FALLBACK_VIDEO =
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export const STOCK_VIDEOS = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
];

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
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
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
              video.play().catch(() => setPlaying(false));
            } else {
              pendingPlayRef.current = true;
              video.load();
            }
          }
        } else {
          pendingPlayRef.current = false;
          video.pause();
          manuallyPausedRef.current = false;
        }
      },
      { threshold: [0, 0.55, 1] },
    );

    observer.observe(root);
    return () => observer.disconnect();
  }, [source]);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      manuallyPausedRef.current = false;
      if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
        pendingPlayRef.current = true;
        video.load();
        return;
      }
      try {
        await video.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      manuallyPausedRef.current = true;
      pendingPlayRef.current = false;
      video.pause();
      setPlaying(false);
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
    if (video.paused) video.play().catch(() => setPlaying(false));
  };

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
          onClick={togglePlayback}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onCanPlay={() => {
            const video = videoRef.current;
            if (!video || !pendingPlayRef.current || manuallyPausedRef.current) return;
            pendingPlayRef.current = false;
            video.play().catch(() => setPlaying(false));
          }}
          onError={handleError}
        />
      ) : (
        <img src={poster} alt={title} className="mini-video-media" />
      )}

      <div className="mini-video-shade" />
      {badge && <span className="mini-video-badge">{badge}</span>}
      {duration && <span className="mini-video-duration">{duration}</span>}

      <button
        type="button"
        className="mini-video-play"
        onClick={(event) => {
          event.stopPropagation();
          togglePlayback();
        }}
        aria-label={playing ? `Pause ${title}` : `Play ${title}`}
      >
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="m8 5 11 7-11 7V5Z" />
          </svg>
        )}
      </button>

      <button
        type="button"
        className="mini-video-sound fs-press"
        onClick={(event) => {
          event.stopPropagation();
          toggleSound();
        }}
        aria-label={muted ? `Turn sound on for ${title}` : `Mute ${title}`}
      >
        {muted ? (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H2v6h4l5 4V5Z" />
            <path d="m19 9-6 6M13 9l6 6" />
          </svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H2v6h4l5 4V5Z" />
            <path d="M15 9.5a4 4 0 0 1 0 5M18 7a7 7 0 0 1 0 10" />
          </svg>
        )}
      </button>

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
