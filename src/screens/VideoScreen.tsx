import { useState, useRef } from "react";
import { useUser } from "../user";
import MiniVideo, { FALLBACK_VIDEO, STOCK_VIDEOS, stockVideoAt } from "../components/MiniVideo";

interface Props {
  onBack: () => void;
}

const RELATED = [
  { title: "The Power of Prayer", creator: "Grace Community", views: "87K", duration: "22:10", img: "https://images.unsplash.com/photo-1744479534061-436c4f2f2ad0?w=300&h=170&fit=crop&auto=format" },
  { title: "Walking by Faith", creator: "Pastor Michael Smith", views: "124K", duration: "31:05", img: "https://images.unsplash.com/photo-1528825539566-2bcb5882445c?w=300&h=170&fit=crop&auto=format" },
  { title: "God's Plan for Your Life", creator: "12:30 Ministries", views: "33K", duration: "18:20", img: "https://images.unsplash.com/photo-1651212332505-300a7539a5cc?w=300&h=170&fit=crop&auto=format" },
  { title: "Faith Over Fear", creator: "New Life Ministries", views: "52K", duration: "10:15", img: "https://images.unsplash.com/photo-1558518665-aa41dba55e2c?w=300&h=170&fit=crop&auto=format" },
];

const BIBLE_REFS = ["Matthew 6:25-34", "Hebrews 11:1", "Romans 8:28", "2 Corinthians 5:7"];

const COMMENTS = [
  { name: "Sarah M.", text: "This message really touched me! God is so good! 🙏", time: "2h", avatar: "SM" },
  { name: "David K.", text: "Pastor Michael's messages always speak directly to my heart.", time: "5h", avatar: "DK" },
  { name: "Grace T.", text: "Sharing this with my entire Bible study group 🔥", time: "1d", avatar: "GT" },
];

export default function VideoScreen({ onBack }: Props) {
  const { user, initials } = useUser();
  const videoRef = useRef<HTMLVideoElement>(null);
  const commentInputRef = useRef<HTMLInputElement>(null);
  const pendingPlaybackRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0.38);
  const [liked, setLiked] = useState(false);
  const [disliked, setDisliked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(COMMENTS);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(true);
  const [videoSource, setVideoSource] = useState(STOCK_VIDEOS[0]);

  const scrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nextProgress = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setProgress(nextProgress);
    if (videoRef.current && duration) {
      videoRef.current.currentTime = nextProgress * duration;
    }
  };

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
        pendingPlaybackRef.current = true;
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
      pendingPlaybackRef.current = false;
      video.pause();
      setPlaying(false);
    }
  };

  const formatTime = (value: number) => {
    if (!Number.isFinite(value)) return "0:00";
    const minutes = Math.floor(value / 60);
    const seconds = Math.floor(value % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const submitComment = () => {
    const text = commentText.trim();
    if (!text) return;
    setComments((current) => [{ name: user.name, text, time: "Now", avatar: initials }, ...current]);
    setCommentText("");
  };

  return (
    <div className="video-screen flex flex-col h-full overflow-y-auto scrollbar-hide" style={{ background: "#0a0814" }}>
      {/* Video area */}
      <div
        className="video-stage fs-fade-in relative flex-shrink-0"
        style={{ background: "#000", aspectRatio: "16/9" }}
        onClick={togglePlayback}
      >
        <video
          ref={videoRef}
          src={videoSource}
          poster="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1280&h=720&fit=crop&auto=format"
          preload="metadata"
          autoPlay
          muted={muted}
          loop
          playsInline
          className="w-full h-full object-cover"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onCanPlay={() => {
            const video = videoRef.current;
            if (!video || !pendingPlaybackRef.current) return;
            pendingPlaybackRef.current = false;
            video.play().catch(() => setPlaying(false));
          }}
          onTimeUpdate={(e) => {
            const video = e.currentTarget;
            if (video.duration) setProgress(video.currentTime / video.duration);
          }}
          onEnded={() => setPlaying(false)}
          onError={() => {
            if (videoSource !== FALLBACK_VIDEO) setVideoSource(FALLBACK_VIDEO);
          }}
        />
        {/* Overlay controls */}
        <div className="absolute inset-0 flex flex-col justify-between p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={(e) => { e.stopPropagation(); onBack(); }}
              className="w-9 h-9 flex items-center justify-center rounded-full"
              style={{ background: "rgba(0,0,0,0.5)" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
            </button>
            <div className="flex items-center gap-2">
              {playing && (
                <span
                  className="fs-fade-in flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-semibold text-white"
                  style={{ background: "rgba(124,92,252,0.85)" }}
                >
                  <span className="fs-eq" style={{ color: "#fff" }}><i /><i /><i /><i /></span>
                  Now Playing
                </span>
              )}
              <button
                onClick={(event) => {
                  event.stopPropagation();
                  setMuted((current) => !current);
                }}
                className="w-9 h-9 flex items-center justify-center rounded-full fs-press"
                style={{ background: "rgba(0,0,0,0.5)" }}
                aria-label={muted ? "Turn sound on" : "Mute video"}
              >
                {muted ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 5 6 9H2v6h4l5 4V5Z" /><path d="m19 9-6 6M13 9l6 6" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 5 6 9H2v6h4l5 4V5Z" /><path d="M15 9.5a4 4 0 0 1 0 5M18 7a7 7 0 0 1 0 10" />
                  </svg>
                )}
              </button>
              <ControlBtn icon="⋮" />
            </div>
          </div>

          {/* Center play btn */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                togglePlayback();
              }}
              aria-label={playing ? "Pause video" : "Play video"}
              className="relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                background: "rgba(124,92,252,0.85)",
                boxShadow: "0 10px 30px rgba(124,92,252,0.5)",
              }}
            >
              {playing ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <>
                  <span className="absolute inset-0 rounded-full" style={{ border: "2px solid rgba(124,92,252,0.6)", animation: "fs-ring 1.8s ease-out infinite" }} />
                  <span className="absolute inset-0 rounded-full" style={{ border: "2px solid rgba(124,92,252,0.4)", animation: "fs-ring 1.8s ease-out infinite", animationDelay: "0.6s" }} />
                  <svg className="fs-scale-in" width="26" height="26" viewBox="0 0 24 24" fill="#fff"><polygon points="5,3 19,12 5,21" /></svg>
                </>
              )}
            </button>
          </div>

          {/* Bottom controls */}
          <div>
            {/* Progress bar */}
            <div className="mb-2 cursor-pointer" onClick={(e) => { e.stopPropagation(); scrub(e); }}>
              <div className="h-1 rounded-full" style={{ background: "rgba(255,255,255,0.3)" }}>
                <div className="h-full rounded-full relative" style={{ width: `${progress * 100}%`, background: "#7c5cfc" }}>
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white shadow" style={{ transform: "translateY(-50%) translateX(50%)" }} />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs text-white/70">
              <span>{formatTime((videoRef.current?.currentTime ?? 0))} / {formatTime(duration)}</span>
              <div className="flex gap-3">
                <span className="text-white/70">1x</span>
                <span className="text-white/70">HD</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round">
                  <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content area */}
      <div className="video-details flex-1 rounded-t-3xl -mt-4 overflow-y-auto scrollbar-hide" style={{ background: "var(--fs-card)", color: "var(--fs-text)" }}>
        <div className="video-details-inner px-5 pt-5 pb-6">
          {/* Title */}
          <h2 className="fs-fade-up text-lg font-bold leading-snug mb-1" style={{ color: "var(--fs-text)" }}>The Power of Prayer</h2>
          <p className="fs-fade-up text-sm mb-4" style={{ color: "var(--fs-text-3)" }}>25,360 views · 2 days ago</p>

          {/* Action bar */}
          <div className="fs-fade-up flex items-center justify-between pb-4 border-b mb-4" style={{ borderColor: "var(--fs-border-soft)" }}>
            {[
              { label: "Like", icon: liked ? "❤️" : "🤍", onPress: () => { setLiked(!liked); setDisliked(false); }, active: liked },
              { label: "Dislike", icon: disliked ? "👎" : "👎🏻", onPress: () => { setDisliked(!disliked); setLiked(false); }, active: disliked },
              { label: "Comment", icon: "💬", onPress: () => commentInputRef.current?.focus(), active: false },
              {
                label: "Share",
                icon: "↗",
                onPress: () => {
                  const data = { title: "The Power of Prayer", text: "Watch The Power of Prayer on FaithStream." };
                  if (navigator.share) navigator.share(data).catch(() => {});
                  else navigator.clipboard?.writeText(`${data.text} ${window.location.href}`).catch(() => {});
                },
                active: false,
              },
              { label: "Save", icon: saved ? "🔖" : "🏷️", onPress: () => setSaved(!saved), active: saved },
            ].map((a) => (
              <button key={a.label} onClick={a.onPress} className="fs-press flex flex-col items-center gap-1">
                <span className="text-xl">{a.icon}</span>
                <span className="text-[10px] font-medium" style={{ color: "var(--fs-text-3)" }}>{a.label}</span>
              </button>
            ))}
          </div>

          {/* Creator */}
          <div className="fs-fade-up flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold" style={{ background: "#7c5cfc" }}>GC</div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-sm" style={{ color: "var(--fs-text)" }}>Grace Community Church</p>
              <p className="text-xs" style={{ color: "var(--fs-text-3)" }}>128K subscribers</p>
            </div>
            <button
              onClick={() => setSubscribed(!subscribed)}
              className="fs-press px-4 py-2 rounded-full text-sm font-semibold transition-all"
              style={subscribed ? { background: "var(--fs-chip)", color: "#7c5cfc" } : { background: "#7c5cfc", color: "#fff" }}
            >
              {subscribed ? "Following" : "Follow"}
            </button>
          </div>

          {/* Description */}
          <button
            className="fs-fade-up fs-press w-full text-left p-4 rounded-2xl mb-4"
            style={{ background: "var(--fs-surface)" }}
            onClick={() => setShowDescription(!showDescription)}
          >
            <p className="text-sm leading-relaxed" style={{ color: "var(--fs-text-2)", display: showDescription ? "block" : "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              Prayer changes everything. Join us as we learn how to build a deeper prayer life and see God move in amazing ways. In this powerful message, Pastor Michael Smith walks us through the principles of effective prayer from Matthew 6 and James 5. Don't miss this life-changing series.
            </p>
            <span className="text-xs font-semibold mt-1 block" style={{ color: "#7c5cfc" }}>
              {showDescription ? "Show less" : "...more"}
            </span>
          </button>

          {/* Bible references */}
          <div className="fs-fade-up mb-5">
            <p className="font-semibold text-sm mb-2" style={{ color: "var(--fs-text)" }}>Bible References</p>
            <div className="flex flex-wrap gap-2">
              {BIBLE_REFS.map((ref) => (
                <span key={ref} className="px-3 py-1.5 rounded-full text-xs font-semibold" style={{ background: "var(--fs-chip)", color: "#7c5cfc" }}>
                  {ref}
                </span>
              ))}
            </div>
          </div>

          {/* Comments */}
          <div className="fs-fade-up mb-4">
            <p className="font-semibold text-sm mb-3" style={{ color: "var(--fs-text)" }}>Comments <span className="font-normal" style={{ color: "var(--fs-text-3)" }}>146</span></p>
            <div className="flex gap-3 mb-4">
              <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold" style={{ background: "#7c5cfc" }}>J</div>
              <div className="flex-1 relative">
                <input
                  ref={commentInputRef}
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submitComment();
                  }}
                  placeholder="Add a comment…"
                  className="w-full pl-4 pr-10 py-2.5 rounded-xl border text-sm outline-none"
                  style={{ borderColor: "var(--fs-border)", background: "var(--fs-input-bg)", color: "var(--fs-text)" }}
                />
                {commentText && (
                  <button onClick={submitComment} aria-label="Post comment" className="fs-press absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "#7c5cfc" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
                  </button>
                )}
              </div>
            </div>
            <div className="fs-stagger">
              {comments.map((c, i) => (
                <div key={i} className="flex gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold" style={{ background: ["#7c5cfc", "#10b981", "#f97316"][i % 3] }}>{c.avatar}</div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2">
                      <p className="text-xs font-semibold" style={{ color: "var(--fs-text)" }}>{c.name}</p>
                      <p className="text-[10px]" style={{ color: "var(--fs-text-3)" }}>{c.time}</p>
                    </div>
                    <p className="text-sm mt-0.5" style={{ color: "var(--fs-text-2)" }}>{c.text}</p>
                    <div className="flex gap-4 mt-1.5">
                      <button className="fs-press text-[11px] font-medium" style={{ color: "var(--fs-text-3)" }}>👍</button>
                      <button className="fs-press text-[11px] font-medium" style={{ color: "var(--fs-text-3)" }}>Reply</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Related */}
          <div className="fs-fade-up mb-6">
            <p className="font-semibold text-base mb-3" style={{ color: "var(--fs-text)" }}>Related Videos</p>
            <div className="fs-stagger flex flex-col gap-3">
              {RELATED.map((v, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="related-video-thumb relative rounded-xl overflow-hidden flex-shrink-0">
                    <MiniVideo src={stockVideoAt(i + 6)} poster={v.img} title={v.title} duration={v.duration} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-snug line-clamp-2" style={{ color: "var(--fs-text)" }}>{v.title}</p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--fs-text-3)" }}>{v.creator}</p>
                    <p className="text-xs" style={{ color: "var(--fs-text-3)" }}>{v.views} views</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ControlBtn({ icon }: { icon: string }) {
  return (
    <div className="w-9 h-9 flex items-center justify-center rounded-full text-white font-bold" style={{ background: "rgba(0,0,0,0.5)" }}>
      {icon}
    </div>
  );
}
