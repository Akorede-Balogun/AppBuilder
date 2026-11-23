import { useRef, useState } from "react";
import Image from "next/image";
import { useUser } from "../user";
import MiniVideo, { stockVideoAt, videoForTitle } from "../components/MiniVideo";

interface Props {
  onVideoPress: () => void;
  onProfilePress?: () => void;
}

const CATEGORIES = ["For You", "Following", "Live", "Music", "Podcasts", "Sermons"];

const FEATURED = {
  title: "Walking in Faith, Not by Sight",
  creator: "Pastor Michael Smith",
  church: "Grace Community Church",
  duration: "28:45",
  views: "124K",
  img: "https://images.unsplash.com/photo-1769755409781-9e8924c57362?w=800&h=450&fit=crop&auto=format",
};

const VIDEOS = [
  {
    title: "The Power of Prayer",
    creator: "Grace Community Church",
    views: "87K",
    duration: "22:10",
    date: "2d ago",
    img: "https://images.unsplash.com/photo-1744479534061-436c4f2f2ad0?w=300&h=170&fit=crop&auto=format",
    avatar: "GC",
    live: false,
  },
  {
    title: "Worship Playlist 2024",
    creator: "FaithStream Music",
    views: "241K",
    duration: "1:15:30",
    date: "1w ago",
    img: "https://images.unsplash.com/photo-1620495137036-fccf4af581bf?w=300&h=170&fit=crop&auto=format",
    avatar: "FM",
    live: false,
  },
  {
    title: "Faith Over Fear",
    creator: "New Life Ministries",
    views: "52K",
    duration: "10:15",
    date: "3d ago",
    img: "https://images.unsplash.com/photo-1558518665-aa41dba55e2c?w=300&h=170&fit=crop&auto=format",
    avatar: "NL",
    live: false,
  },
  {
    title: "God's Plan for Your Life",
    creator: "12:30 Ministries",
    views: "33K",
    duration: "18:20",
    date: "5d ago",
    img: "https://images.unsplash.com/photo-1651212332505-300a7539a5cc?w=300&h=170&fit=crop&auto=format",
    avatar: "12",
    live: false,
  },
  {
    title: "Sunday Live Service",
    creator: "Grace Community Church",
    views: "1.2K watching",
    duration: "LIVE",
    date: "Now",
    img: "https://images.unsplash.com/photo-1769755409781-9e8924c57362?w=300&h=170&fit=crop&auto=format",
    avatar: "GC",
    live: true,
  },
  {
    title: "The Good Shepherd",
    creator: "Hillside Fellowship",
    views: "19K",
    duration: "31:12",
    date: "1w ago",
    img: "https://images.unsplash.com/photo-1528825539566-2bcb5882445c?w=300&h=170&fit=crop&auto=format",
    avatar: "HF",
    live: false,
  },
];

const LIVE_NOW = [
  { title: "Sunday Live Service", creator: "Grace Community Church", views: "1.2K watching", duration: "LIVE", date: "Now", img: "https://images.unsplash.com/photo-1769755409781-9e8924c57362?w=300&h=170&fit=crop&auto=format", avatar: "GC", live: true },
  { title: "Midweek Prayer & Worship", creator: "New Life Ministries", views: "486 watching", duration: "LIVE", date: "Now", img: "https://images.unsplash.com/photo-1558518665-aa41dba55e2c?w=300&h=170&fit=crop&auto=format", avatar: "NL", live: true },
  { title: "Youth Night Live", creator: "Hillside Fellowship", views: "934 watching", duration: "LIVE", date: "Now", img: "https://images.unsplash.com/photo-1528825539566-2bcb5882445c?w=300&h=170&fit=crop&auto=format", avatar: "HF", live: true },
];

type Vid = typeof VIDEOS[0];

// Dedicated content for each section tab so every page lands populated
const SECTION_VIDEOS: Record<string, Vid[]> = {
  Sermons: [
    { title: "The Power of Prayer", creator: "Grace Community Church", views: "87K", duration: "22:10", date: "2d ago", img: "https://images.unsplash.com/photo-1744479534061-436c4f2f2ad0?w=300&h=170&fit=crop&auto=format", avatar: "GC", live: false },
    { title: "Faith Over Fear", creator: "New Life Ministries", views: "52K", duration: "10:15", date: "3d ago", img: "https://images.unsplash.com/photo-1558518665-aa41dba55e2c?w=300&h=170&fit=crop&auto=format", avatar: "NL", live: false },
    { title: "The Good Shepherd", creator: "Hillside Fellowship", views: "19K", duration: "31:12", date: "1w ago", img: "https://images.unsplash.com/photo-1528825539566-2bcb5882445c?w=300&h=170&fit=crop&auto=format", avatar: "HF", live: false },
    { title: "Walking in Grace", creator: "Pastor Michael Smith", views: "64K", duration: "27:40", date: "4d ago", img: "https://images.unsplash.com/photo-1651212332505-300a7539a5cc?w=300&h=170&fit=crop&auto=format", avatar: "PM", live: false },
  ],
  Music: [
    { title: "Worship Playlist 2024", creator: "FaithStream Music", views: "241K", duration: "1:15:30", date: "1w ago", img: "https://images.unsplash.com/photo-1620495137036-fccf4af581bf?w=300&h=170&fit=crop&auto=format", avatar: "FM", live: false },
    { title: "Hymns of Hope", creator: "Worship Collective", views: "98K", duration: "48:12", date: "2w ago", img: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=300&h=170&fit=crop&auto=format", avatar: "WC", live: false },
    { title: "Acoustic Praise Sessions", creator: "FaithStream Music", views: "45K", duration: "33:05", date: "5d ago", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=170&fit=crop&auto=format", avatar: "FM", live: false },
    { title: "Sunday Choir Live", creator: "Grace Community Church", views: "72K", duration: "52:18", date: "1w ago", img: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=300&h=170&fit=crop&auto=format", avatar: "GC", live: false },
  ],
  Podcasts: [
    { title: "God's Plan for Your Life", creator: "12:30 Ministries", views: "33K", duration: "18:20", date: "5d ago", img: "https://images.unsplash.com/photo-1651212332505-300a7539a5cc?w=300&h=170&fit=crop&auto=format", avatar: "12", live: false },
    { title: "Faith & Culture Talk", creator: "Bible Study Daily", views: "21K", duration: "41:30", date: "3d ago", img: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=300&h=170&fit=crop&auto=format", avatar: "BS", live: false },
    { title: "Questions of Faith", creator: "New Life Ministries", views: "16K", duration: "38:55", date: "1w ago", img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=300&h=170&fit=crop&auto=format", avatar: "NL", live: false },
    { title: "Everyday Discipleship", creator: "Hillside Fellowship", views: "12K", duration: "29:44", date: "2w ago", img: "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=300&h=170&fit=crop&auto=format", avatar: "HF", live: false },
  ],
};

const CREATORS = [
  { name: "Pastor Michael Smith", sub: "128K followers", avatar: "PM", color: "#7c5cfc" },
  { name: "Worship Collective", sub: "89K followers", avatar: "WC", color: "#f5c518" },
  { name: "Bible Study Daily", sub: "67K followers", avatar: "BS", color: "#10b981" },
  { name: "Grace Community", sub: "1.2M followers", avatar: "GC", color: "#ef4444" },
];

export default function HomeScreen({ onVideoPress, onProfilePress }: Props) {
  const { user, initials } = useUser();
  const [activeCategory, setActiveCategory] = useState("For You");
  const [menuOpen, setMenuOpen] = useState(false);
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [saved, setSaved] = useState<Set<number>>(new Set());

  const toggleLike = (i: number) =>
    setLiked((prev) => { const n = new Set(prev); n.has(i) ? n.delete(i) : n.add(i); return n; });
  const toggleSave = (i: number) =>
    setSaved((prev) => { const n = new Set(prev); n.has(i) ? n.delete(i) : n.add(i); return n; });

  const firstName = user.name.split(/\s+/)[0] || user.name;
  const sectionVideos = SECTION_VIDEOS[activeCategory] ?? [];

  return (
    <div className="home-screen flex flex-col h-full overflow-y-auto scrollbar-hide bottom-safe" style={{ background: "var(--fs-bg)" }}>
      {/* Header */}
      <div className="screen-header home-header flex items-center justify-between px-5 py-3 pt-5 fs-fade-down">
        <div>
          <p className="text-xs font-medium" style={{ color: "var(--fs-text-3)" }}>Good morning</p>
          <p className="text-lg font-bold" style={{ color: "var(--fs-text)" }}>{firstName} <span>👋</span></p>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="relative flex items-center justify-center w-10 h-10 rounded-full fs-press"
            style={{ background: "var(--fs-chip)" }}
            aria-label="Notifications"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="2" strokeLinecap="round">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
            </svg>
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full ring-2" style={{ background: "#ef4444", "--tw-ring-color": "var(--fs-chip)" } as React.CSSProperties} />
          </button>
          <button
            onClick={onProfilePress}
            aria-label="Open profile"
            className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold fs-press ring-2"
            style={{ background: "linear-gradient(135deg, #7c5cfc, #5b35d5)", "--tw-ring-color": "rgba(124,92,252,0.25)" } as React.CSSProperties}
          >
            {initials}
          </button>
        </div>
      </div>

      {/* Section selector — dropdown menu. */}
      <div className="home-section-selector px-5 py-3 relative" style={{ zIndex: 30 }}>
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#7c5cfc" }}>You are viewing</p>
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-haspopup="listbox"
          aria-expanded={menuOpen}
          className="w-full flex items-center justify-between rounded-2xl px-4 py-3.5 text-left transition-colors"
          style={{
            background: "var(--fs-card)",
            border: "1px solid var(--fs-border)",
            boxShadow: menuOpen ? "0 8px 24px rgba(124,92,252,0.18)" : "0 1px 2px rgba(0,0,0,0.04)",
          }}
        >
          <span className="text-lg font-extrabold" style={{ color: "var(--fs-text)" }}>{activeCategory}</span>
          <svg
            width="20" height="20" viewBox="0 0 24 24" fill="none"
            style={{ transform: menuOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s ease" }}
          >
            <path d="M6 9l6 6 6-6" stroke="#7c5cfc" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {menuOpen && (
          <>
            <div className="fixed inset-0" style={{ zIndex: 20 }} onClick={() => setMenuOpen(false)} />
            <ul
              role="listbox"
              className="absolute left-5 right-5 mt-2 rounded-2xl overflow-hidden fs-fade-down"
              style={{
                background: "var(--fs-card)",
                border: "1px solid var(--fs-border)",
                boxShadow: "0 16px 40px rgba(0,0,0,0.22)",
                zIndex: 40,
              }}
            >
              {CATEGORIES.map((c) => {
                const active = activeCategory === c;
                return (
                  <li key={c} role="option" aria-selected={active}>
                    <button
                      onClick={() => {
                        setActiveCategory(c);
                        setMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left text-base font-semibold transition-colors"
                      style={{
                        background: active ? "rgba(124,92,252,0.12)" : "transparent",
                        color: active ? "#7c5cfc" : "var(--fs-text)",
                      }}
                    >
                      <span
                        className="w-2 h-2 rounded-full inline-block"
                        style={{ background: active ? "#7c5cfc" : "transparent" }}
                      />
                      {c}
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </div>

      {activeCategory === "For You" ? (
        <>
          {/* Featured banner */}
          <div className="featured-wrap px-5 mb-6">
            <div
              className="featured-card group relative w-full rounded-3xl overflow-hidden fs-scale-in fs-press"
              style={{ aspectRatio: "16/9", boxShadow: "0 20px 45px rgba(124,92,252,0.35)", border: "1px solid rgba(124,92,252,0.35)" }}
            >
              <MiniVideo src={stockVideoAt(0)} poster={FEATURED.img} title={FEATURED.title} duration={FEATURED.duration} onOpen={onVideoPress} />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,6,26,0.92) 35%, rgba(10,6,26,0.15) 100%)", pointerEvents: "none" }} />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-left text-white" style={{ pointerEvents: "none" }}>
                <span className="inline-block text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full mb-2" style={{ background: "#f5c518", color: "#3a2a00" }}>★ FEATURED</span>
                <p className="font-extrabold text-xl leading-snug">{FEATURED.title}</p>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-white/80">{FEATURED.creator} • {FEATURED.views} views</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended for you */}
          <section className="mb-6">
            <SectionHeader title="Recommended for you" onSeeAll={onVideoPress} />
            <div className="video-rail recommended-rail flex gap-3 px-5 pb-1 overflow-x-auto scrollbar-hide fs-stagger">
              {VIDEOS.slice(0, 4).map((v, i) => (
                <HorizontalVideoCard key={i} video={v} mediaIndex={i + 1} onPress={onVideoPress} liked={liked.has(i)} saved={saved.has(i)} onLike={() => toggleLike(i)} onSave={() => toggleSave(i)} />
              ))}
            </div>
          </section>

          {/* Music is intentionally separate from autoplay video feeds. */}
          <section className="mb-6">
            <SectionHeader title="FaithStream Music" onSeeAll={() => setActiveCategory("Music")} />
            <div className="music-preview-grid grid grid-cols-2 gap-3 px-5 fs-stagger">
              {SECTION_VIDEOS.Music.slice(0, 2).map((track, i) => (
                <GridVideoCard key={i} video={track} onPress={onVideoPress} audioOnly />
              ))}
            </div>
          </section>

          {/* Trending */}
          <section className="mb-6">
            <SectionHeader title="Trending Now 🔥" onSeeAll={onVideoPress} />
            <div className="trending-grid flex flex-col gap-4 px-5 fs-stagger">
              {VIDEOS.slice(1, 4).map((v, i) => (
                <ListVideoCard key={i} video={v} mediaIndex={i + 5} onPress={onVideoPress} index={i + 1} />
              ))}
            </div>
          </section>

          {/* Live Now */}
          <section className="mb-6">
            <SectionHeader title="Live Now 🔴" onSeeAll={() => setActiveCategory("Live")} />
            <div className="video-rail live-rail flex gap-3 px-5 pb-1 overflow-x-auto scrollbar-hide fs-stagger">
              {LIVE_NOW.map((v, i) => (
                <LiveCard key={i} video={v} mediaIndex={i + 8} onPress={onVideoPress} />
              ))}
            </div>
          </section>

          {/* Recommended Creators */}
          <section className="mb-4">
            <SectionHeader title="Recommended Creators" onSeeAll={() => setActiveCategory("Following")} />
            <div className="video-rail creator-rail flex gap-3 px-5 pb-2 overflow-x-auto scrollbar-hide fs-stagger">
              {CREATORS.map((c, i) => (
                <CreatorCard key={i} creator={c} />
              ))}
            </div>
          </section>
        </>
      ) : activeCategory === "Following" ? (
        <section className="mb-4">
          <SectionHeader title="Creators you follow" />
          <div className="grid grid-cols-2 gap-3 px-5 fs-stagger">
            {CREATORS.map((c, i) => (
              <div key={i} className="flex justify-center"><CreatorCard creator={c} /></div>
            ))}
          </div>
        </section>
      ) : activeCategory === "Live" ? (
        <section className="mb-4">
          <SectionHeader title="Live right now 🔴" />
          <div className="grid grid-cols-1 gap-4 px-5 fs-stagger">
            {LIVE_NOW.map((v, i) => (
              <LiveWideCard key={i} video={v} mediaIndex={i + 11} onPress={onVideoPress} />
            ))}
          </div>
        </section>
      ) : sectionVideos.length > 0 ? (
        <section className="mb-4">
          <SectionHeader title={`Top in ${activeCategory}`} />
          <div className="grid grid-cols-2 gap-3 px-5 fs-stagger">
            {sectionVideos.map((v, i) => (
              <GridVideoCard
                key={i}
                video={v}
                onPress={onVideoPress}
                mediaIndex={i + 14}
                audioOnly={activeCategory === "Music" || activeCategory === "Podcasts"}
              />
            ))}
          </div>
        </section>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center gap-2 px-8 py-16 text-center fs-fade-in">
          <span className="text-4xl">🕊️</span>
          <p className="text-sm" style={{ color: "var(--fs-text-3)" }}>No {activeCategory.toLowerCase()} content yet — check back soon.</p>
        </div>
      )}
    </div>
  );
}

function SectionHeader({ title, onSeeAll }: { title: string; onSeeAll?: () => void }) {
  return (
    <div className="flex items-center justify-between px-5 mb-3 fs-fade-up">
      <p className="font-bold text-[17px]" style={{ color: "var(--fs-text)" }}>{title}</p>
      {onSeeAll && (
        <button
          onClick={onSeeAll}
          className="text-xs font-semibold fs-press flex items-center gap-1 px-2 py-1 rounded-full"
          style={{ color: "#7c5cfc", background: "var(--fs-chip)" }}
        >
          See all
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M9 6l6 6-6 6" /></svg>
        </button>
      )}
    </div>
  );
}

function HorizontalVideoCard({ video, mediaIndex, onPress, liked, saved, onLike, onSave }: {
  video: typeof VIDEOS[0]; onPress: () => void;
  mediaIndex: number;
  liked: boolean; saved: boolean; onLike: () => void; onSave: () => void;
}) {
  return (
    <div className="horizontal-video-card flex-shrink-0 rounded-2xl overflow-hidden shadow-sm border fs-press" style={{ width: 200, borderColor: "var(--fs-border-soft)", background: "var(--fs-card)" }}>
      <MiniVideo
        src={stockVideoAt(mediaIndex)}
        poster={video.img}
        title={video.title}
        duration={video.duration}
        badge={video.live ? "LIVE" : undefined}
        onOpen={onPress}
        className="aspect-video"
      />
      <div className="p-2.5">
        <div className="flex items-start gap-2">
          <AvatarCircle label={video.avatar} size={28} />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold leading-snug line-clamp-2" style={{ color: "var(--fs-text)" }}>{video.title}</p>
            <p className="text-[10px] mt-0.5 truncate" style={{ color: "var(--fs-text-3)" }}>{video.creator}</p>
            <p className="text-[10px]" style={{ color: "var(--fs-text-3)" }}>{video.views} views · {video.date}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 mt-2 pt-2 border-t" style={{ borderColor: "var(--fs-border-soft)" }}>
          <ActionBtn icon={liked ? "❤️" : "🤍"} onPress={onLike} active={liked} />
          <ActionBtn icon="💬" onPress={onPress} active={false} />
          <ActionBtn icon={saved ? "🔖" : "🏷️"} onPress={onSave} active={saved} />
          <ActionBtn icon="↗" onPress={() => shareVideo(video.title)} active={false} />
        </div>
      </div>
    </div>
  );
}

function ListVideoCard({ video, mediaIndex, onPress, index }: { video: typeof VIDEOS[0]; mediaIndex: number; onPress: () => void; index: number }) {
  return (
    <div className="flex items-start gap-3 w-full text-left fs-press">
      <span className="text-2xl font-black mt-1" style={{ color: "var(--fs-text-3)", opacity: 0.7, minWidth: 28, textAlign: "right" }}>{index}</span>
      <div className="relative rounded-xl overflow-hidden flex-shrink-0" style={{ width: 110, height: 62 }}>
        <MiniVideo src={stockVideoAt(mediaIndex)} poster={video.img} title={video.title} duration={video.duration} onOpen={onPress} />
      </div>
      <button onClick={onPress} className="flex-1 min-w-0 text-left">
        <p className="text-sm font-semibold leading-snug line-clamp-2" style={{ color: "var(--fs-text)" }}>{video.title}</p>
        <p className="text-xs mt-0.5" style={{ color: "var(--fs-text-3)" }}>{video.creator}</p>
        <p className="text-xs" style={{ color: "var(--fs-text-3)" }}>{video.views} views · {video.date}</p>
      </button>
    </div>
  );
}

function LiveCard({ video, mediaIndex, onPress }: { video: typeof VIDEOS[0]; mediaIndex: number; onPress: () => void }) {
  return (
    <div className="flex-shrink-0 rounded-2xl overflow-hidden shadow-sm fs-press" style={{ width: 160 }}>
      <div className="relative" style={{ aspectRatio: "16/9" }}>
        <MiniVideo src={stockVideoAt(mediaIndex)} poster={video.img} title={video.title} badge="LIVE" onOpen={onPress} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div className="absolute bottom-0 left-0 right-0 p-2 text-white" style={{ pointerEvents: "none" }}>
          <p className="text-[11px] font-semibold leading-tight line-clamp-1">{video.title}</p>
          <p className="text-[10px] text-white/70">{video.views}</p>
        </div>
      </div>
    </div>
  );
}

function GridVideoCard({ video, onPress, mediaIndex = 0, audioOnly = false }: {
  video: typeof VIDEOS[0];
  onPress: () => void;
  mediaIndex?: number;
  audioOnly?: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => setAudioPlaying(false));
    } else {
      audio.pause();
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden border text-left fs-press" style={{ borderColor: "var(--fs-border-soft)", background: "var(--fs-card)" }}>
      <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
        {audioOnly ? (
          <>
            <Image
              src={video.img}
              alt=""
              fill
              sizes="(min-width: 768px) 240px, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,6,26,0.7), rgba(10,6,26,0.12))" }} />
            <audio
              ref={audioRef}
              src={videoForTitle(video.title)}
              preload="metadata"
              onPlay={() => setAudioPlaying(true)}
              onPause={() => setAudioPlaying(false)}
              onEnded={() => setAudioPlaying(false)}
            />
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={audioPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
              className="audio-preview-play"
            >
              {audioPlaying ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="m8 5 11 7-11 7V5Z" />
                </svg>
              )}
            </button>
            <span className="audio-preview-badge">AUDIO</span>
            <span className="mini-video-duration">{video.duration}</span>
          </>
        ) : (
          <MiniVideo src={stockVideoAt(mediaIndex)} poster={video.img} title={video.title} duration={video.duration} onOpen={onPress} />
        )}
      </div>
      <button onClick={audioOnly ? toggleAudio : onPress} className="w-full p-2.5 flex items-start gap-2 text-left">
        <AvatarCircle label={video.avatar} size={28} />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold leading-snug line-clamp-2" style={{ color: "var(--fs-text)" }}>{video.title}</p>
          <p className="text-[10px] mt-0.5 truncate" style={{ color: "var(--fs-text-3)" }}>{video.creator}</p>
          <p className="text-[10px]" style={{ color: "var(--fs-text-3)" }}>{video.views} views · {video.date}</p>
        </div>
      </button>
    </div>
  );
}

function LiveWideCard({ video, mediaIndex, onPress }: { video: typeof VIDEOS[0]; mediaIndex: number; onPress: () => void }) {
  return (
    <div className="relative w-full rounded-2xl overflow-hidden fs-press" style={{ aspectRatio: "16/9", border: "1px solid var(--fs-border-soft)" }}>
      <MiniVideo src={stockVideoAt(mediaIndex)} poster={video.img} title={video.title} badge="LIVE" onOpen={onPress} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 55%)", pointerEvents: "none" }} />
      <div className="absolute bottom-0 left-0 right-0 p-4 text-left text-white" style={{ pointerEvents: "none" }}>
        <p className="text-sm font-bold leading-tight">{video.title}</p>
        <p className="text-xs text-white/80 mt-0.5">{video.creator} • {video.views}</p>
      </div>
    </div>
  );
}

function CreatorCard({ creator }: { creator: typeof CREATORS[0] }) {
  const [following, setFollowing] = useState(false);
  return (
    <div className="flex-shrink-0 flex flex-col items-center gap-2 p-4 rounded-2xl border" style={{ width: 120, borderColor: "var(--fs-border-soft)", background: "var(--fs-card)" }}>
      <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-lg font-bold" style={{ background: creator.color }}>
        {creator.avatar}
      </div>
      <div className="text-center">
        <p className="text-xs font-semibold leading-tight" style={{ color: "var(--fs-text)" }}>{creator.name}</p>
        <p className="text-[10px] mt-0.5" style={{ color: "var(--fs-text-3)" }}>{creator.sub}</p>
      </div>
      <button
        onClick={() => setFollowing(!following)}
        className="text-xs font-semibold px-3 py-1 rounded-full transition-all fs-press"
        style={following ? { background: "var(--fs-chip)", color: "#7c5cfc" } : { background: "#7c5cfc", color: "#fff" }}
      >
        {following ? "Following" : "Follow"}
      </button>
    </div>
  );
}

function ActionBtn({ icon, onPress, active }: { icon: string; onPress: () => void; active: boolean }) {
  return (
    <button onClick={onPress} className="text-sm transition-transform active:scale-125">
      {icon}
    </button>
  );
}

function shareVideo(title: string) {
  const shareData = { title, text: `Watch “${title}” on FaithStream.` };
  if (navigator.share) {
    navigator.share(shareData).catch(() => {});
    return;
  }
  navigator.clipboard?.writeText(`${shareData.text} ${window.location.href}`).catch(() => {});
}

function AvatarCircle({ label, size }: { label: string; size: number }) {
  const colors: Record<string, string> = { GC: "#7c5cfc", FM: "#f5c518", NL: "#10b981", "12": "#ef4444", HF: "#3b82f6", PM: "#f97316" };
  const bg = colors[label] || "#7c5cfc";
  return (
    <div className="flex-shrink-0 flex items-center justify-center rounded-full text-white font-bold" style={{ width: size, height: size, background: bg, fontSize: size * 0.35 }}>
      {label}
    </div>
  );
}
