import { useState } from "react";

interface Props {
  onVideoPress: () => void;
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

const CREATORS = [
  { name: "Pastor Michael Smith", sub: "128K followers", avatar: "PM", color: "#7c5cfc" },
  { name: "Worship Collective", sub: "89K followers", avatar: "WC", color: "#f5c518" },
  { name: "Bible Study Daily", sub: "67K followers", avatar: "BS", color: "#10b981" },
  { name: "Grace Community", sub: "1.2M followers", avatar: "GC", color: "#ef4444" },
];

export default function HomeScreen({ onVideoPress }: Props) {
  const [activeCategory, setActiveCategory] = useState("For You");
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [saved, setSaved] = useState<Set<number>>(new Set());

  const toggleLike = (i: number) =>
    setLiked((prev) => { const n = new Set(prev); n.has(i) ? n.delete(i) : n.add(i); return n; });
  const toggleSave = (i: number) =>
    setSaved((prev) => { const n = new Set(prev); n.has(i) ? n.delete(i) : n.add(i); return n; });

  return (
    <div className="home-screen flex flex-col h-full overflow-y-auto scrollbar-hide bottom-safe" style={{ background: "var(--fs-bg)" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 pt-5 fs-fade-down">
        <div>
          <p className="text-xs font-medium" style={{ color: "var(--fs-text-3)" }}>Good morning</p>
          <p className="text-lg font-bold" style={{ color: "var(--fs-text)" }}>James <span>👋</span></p>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2 fs-press">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--fs-text-2)" strokeWidth="2" strokeLinecap="round">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
            </svg>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{ background: "#7c5cfc" }} />
          </button>
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}>J</div>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 px-5 pb-3 overflow-x-auto scrollbar-hide fs-stagger">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setActiveCategory(c)}
            className="flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all fs-press"
            style={
              activeCategory === c
                ? { background: "#7c5cfc", color: "#fff" }
                : { background: "var(--fs-chip)", color: "#7c5cfc" }
            }
          >
            {c}
          </button>
        ))}
      </div>

      {/* Featured card */}
      <div className="featured-wrap px-5 mb-5">
        <button
          onClick={onVideoPress}
          className="featured-card relative w-full rounded-2xl overflow-hidden fs-scale-in fs-press"
          style={{ aspectRatio: "16/9" }}
        >
          <img src={FEATURED.img} alt={FEATURED.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 40%, rgba(0,0,0,0.1) 100%)" }} />
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <p className="text-xs font-semibold mb-1" style={{ color: "#f5c518" }}>FEATURED</p>
            <p className="font-bold text-base leading-snug">{FEATURED.title}</p>
            <div className="flex items-center justify-between mt-1">
              <p className="text-xs text-white/70">{FEATURED.creator} • {FEATURED.views} views</p>
              <span className="text-xs bg-black/50 rounded px-2 py-0.5">{FEATURED.duration}</span>
            </div>
          </div>
        </button>
      </div>

      {/* Section: Recommended for you */}
      <section className="mb-6">
        <SectionHeader title="Recommended for you" onSeeAll={onVideoPress} />
        <div className="video-rail flex gap-3 px-5 pb-1 overflow-x-auto scrollbar-hide fs-stagger">
          {VIDEOS.slice(0, 4).map((v, i) => (
            <HorizontalVideoCard key={i} video={v} onPress={onVideoPress} liked={liked.has(i)} saved={saved.has(i)} onLike={() => toggleLike(i)} onSave={() => toggleSave(i)} />
          ))}
        </div>
      </section>

      {/* Section: Trending */}
      <section className="mb-6">
        <SectionHeader title="Trending Now 🔥" onSeeAll={onVideoPress} />
        <div className="trending-grid flex flex-col gap-4 px-5 fs-stagger">
          {VIDEOS.slice(1, 4).map((v, i) => (
            <ListVideoCard key={i} video={v} onPress={onVideoPress} index={i + 1} />
          ))}
        </div>
      </section>

      {/* Section: Live Now */}
      <section className="mb-6">
        <SectionHeader title="Live Now 🔴" onSeeAll={onVideoPress} />
        <div className="video-rail flex gap-3 px-5 pb-1 overflow-x-auto scrollbar-hide fs-stagger">
          {LIVE_NOW.map((v, i) => (
            <LiveCard key={i} video={v} onPress={onVideoPress} />
          ))}
        </div>
      </section>

      {/* Section: Recommended Creators */}
      <section className="mb-4">
        <SectionHeader title="Recommended Creators" onSeeAll={onVideoPress} />
        <div className="video-rail flex gap-3 px-5 pb-2 overflow-x-auto scrollbar-hide fs-stagger">
          {CREATORS.map((c, i) => (
            <CreatorCard key={i} creator={c} />
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHeader({ title, onSeeAll }: { title: string; onSeeAll?: () => void }) {
  return (
    <div className="flex items-center justify-between px-5 mb-3 fs-fade-up">
      <p className="font-bold text-[17px]" style={{ color: "var(--fs-text)" }}>{title}</p>
      <button
        onClick={onSeeAll}
        className="text-xs font-semibold fs-press flex items-center gap-1 px-2 py-1 rounded-full"
        style={{ color: "#7c5cfc", background: "var(--fs-chip)" }}
      >
        See all
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M9 6l6 6-6 6" /></svg>
      </button>
    </div>
  );
}

function HorizontalVideoCard({ video, onPress, liked, saved, onLike, onSave }: {
  video: typeof VIDEOS[0]; onPress: () => void;
  liked: boolean; saved: boolean; onLike: () => void; onSave: () => void;
}) {
  return (
    <div className="horizontal-video-card flex-shrink-0 rounded-2xl overflow-hidden shadow-sm border fs-press" style={{ width: 200, borderColor: "var(--fs-border-soft)", background: "var(--fs-card)" }}>
      <button onClick={onPress} className="relative w-full" style={{ aspectRatio: "16/9", display: "block" }}>
        <img src={video.img} alt={video.title} className="w-full h-full object-cover" />
        {video.live && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">LIVE</span>
        )}
        <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-semibold px-1.5 py-0.5 rounded">{video.duration}</span>
      </button>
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
          <ActionBtn icon="💬" onPress={() => {}} active={false} />
          <ActionBtn icon={saved ? "🔖" : "🏷️"} onPress={onSave} active={saved} />
          <ActionBtn icon="↗" onPress={() => {}} active={false} />
        </div>
      </div>
    </div>
  );
}

function ListVideoCard({ video, onPress, index }: { video: typeof VIDEOS[0]; onPress: () => void; index: number }) {
  return (
    <button onClick={onPress} className="flex items-start gap-3 w-full text-left fs-press">
      <span className="text-2xl font-black mt-1" style={{ color: "var(--fs-text-3)", opacity: 0.7, minWidth: 28, textAlign: "right" }}>{index}</span>
      <div className="relative rounded-xl overflow-hidden flex-shrink-0" style={{ width: 110, height: 62 }}>
        <img src={video.img} alt={video.title} className="w-full h-full object-cover" />
        <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[9px] font-semibold px-1 py-0.5 rounded">{video.duration}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold leading-snug line-clamp-2" style={{ color: "var(--fs-text)" }}>{video.title}</p>
        <p className="text-xs mt-0.5" style={{ color: "var(--fs-text-3)" }}>{video.creator}</p>
        <p className="text-xs" style={{ color: "var(--fs-text-3)" }}>{video.views} views · {video.date}</p>
      </div>
    </button>
  );
}

function LiveCard({ video, onPress }: { video: typeof VIDEOS[0]; onPress: () => void }) {
  return (
    <button onClick={onPress} className="flex-shrink-0 rounded-2xl overflow-hidden shadow-sm fs-press" style={{ width: 160 }}>
      <div className="relative" style={{ aspectRatio: "16/9" }}>
        <img src={video.img} alt={video.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }} />
        <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
          LIVE
        </span>
        <div className="absolute bottom-0 left-0 right-0 p-2 text-white">
          <p className="text-[11px] font-semibold leading-tight line-clamp-1">{video.title}</p>
          <p className="text-[10px] text-white/70">{video.views}</p>
        </div>
      </div>
    </button>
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

function AvatarCircle({ label, size }: { label: string; size: number }) {
  const colors: Record<string, string> = { GC: "#7c5cfc", FM: "#f5c518", NL: "#10b981", "12": "#ef4444", HF: "#3b82f6", PM: "#f97316" };
  const bg = colors[label] || "#7c5cfc";
  return (
    <div className="flex-shrink-0 flex items-center justify-center rounded-full text-white font-bold" style={{ width: size, height: size, background: bg, fontSize: size * 0.35 }}>
      {label}
    </div>
  );
}
