import { useState } from "react";
import MiniVideo, { videoForTitle } from "../components/MiniVideo";

interface Props {
  onVideoPress: () => void;
}

const FILTER_TABS = ["All", "Videos", "Churches", "Creators", "Playlists", "Live"];

const CATEGORIES = [
  { label: "Sermons", emoji: "📖", color: "#7c5cfc" },
  { label: "Worship", emoji: "🎵", color: "#f5c518" },
  { label: "Bible Study", emoji: "✝️", color: "#10b981" },
  { label: "Testimonies", emoji: "🙏", color: "#f97316" },
  { label: "Movies", emoji: "🎬", color: "#ef4444" },
  { label: "Devotionals", emoji: "☀️", color: "#3b82f6" },
  { label: "Prayer", emoji: "🕊️", color: "#8b5cf6" },
  { label: "Kids", emoji: "⭐", color: "#ec4899" },
  { label: "Youth", emoji: "⚡", color: "#14b8a6" },
  { label: "Marriage", emoji: "💍", color: "#f43f5e" },
  { label: "Leadership", emoji: "🏆", color: "#a855f7" },
  { label: "Missions", emoji: "🌍", color: "#22c55e" },
];

const TRENDING = [
  { title: "Faith That Moves Mountains", creator: "Hope Church", views: "234K", duration: "35:18", img: "https://images.unsplash.com/photo-1541346183200-e8e117d945dd?w=300&h=170&fit=crop&auto=format" },
  { title: "Living for His Glory", creator: "Grace Community", views: "189K", duration: "28:45", img: "https://images.unsplash.com/photo-1528825539566-2bcb5882445c?w=300&h=170&fit=crop&auto=format" },
];

const CHURCHES = [
  { name: "Grace Community Church", location: "Atlanta, GA", followers: "1.2M", avatar: "GC", color: "#7c5cfc" },
  { name: "New Life Ministries", location: "Houston, TX", followers: "890K", avatar: "NL", color: "#10b981" },
  { name: "Hope Fellowship", location: "Chicago, IL", followers: "456K", avatar: "HF", color: "#3b82f6" },
  { name: "Hillside Church", location: "Los Angeles, CA", followers: "320K", avatar: "HC", color: "#f97316" },
];

export default function ExploreScreen({ onVideoPress }: Props) {
  const [activeTab, setActiveTab] = useState("All");
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchValue, setSearchValue] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <div className="explore-screen flex flex-col h-full overflow-y-auto scrollbar-hide bottom-safe" style={{ background: "var(--fs-bg)" }}>
      {/* Header */}
      <div className="screen-header explore-header px-5 pt-5 pb-3 fs-fade-down">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold" style={{ color: "var(--fs-text)" }}>Explore</h1>
          <button className="p-2 fs-press">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--fs-text-2)" strokeWidth="2" strokeLinecap="round">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
            </svg>
          </button>
        </div>

        {/* Search bar */}
        <div className="relative flex items-center">
          <svg className="absolute left-4" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--fs-text-3)" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder="Search videos, churches, creators…"
            className="w-full pl-11 pr-4 py-3 rounded-2xl text-sm outline-none transition-all"
            style={{
              background: "var(--fs-input-bg)",
              color: "var(--fs-text)",
              border: `2px solid ${searchFocused ? "#7c5cfc" : "var(--fs-border)"}`,
            }}
          />
          {searchValue && (
            <button onClick={() => setSearchValue("")} className="absolute right-4 fs-press">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--fs-text-3)" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="explore-filter-tabs flex gap-2 px-5 pb-4 overflow-x-auto scrollbar-hide fs-fade-in">
        {FILTER_TABS.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className="flex-shrink-0 flex items-center justify-center px-5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors"
            style={{
              height: 38,
              ...(activeTab === t
                ? { background: "#7c5cfc", color: "#fff" }
                : { background: "var(--fs-chip)", color: "#7c5cfc" }),
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Categories grid */}
      <div className="explore-categories px-5 mb-5">
        <p className="font-bold text-base mb-3" style={{ color: "var(--fs-text)" }}>Browse by Category</p>
        <div className="grid grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-2.5 fs-stagger">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory((current) => current === cat.label ? "All" : cat.label)}
              aria-pressed={activeCategory === cat.label}
              className="flex flex-col items-center justify-center gap-1.5 px-2 rounded-2xl transition-colors"
              style={{
                background: activeCategory === cat.label ? cat.color : `${cat.color}15`,
                minHeight: 92,
                boxShadow: activeCategory === cat.label ? `0 10px 24px ${cat.color}35` : "none",
              }}
            >
              <span className="text-2xl leading-none">{cat.emoji}</span>
              <span
                className="text-xs font-semibold text-center leading-tight"
                style={{ color: activeCategory === cat.label ? "#fff" : cat.color }}
              >
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Trending Now */}
      <div className="explore-trending px-5 mb-5 fs-fade-up">
        <div className="flex items-center justify-between mb-3">
          <p className="font-bold text-base" style={{ color: "var(--fs-text)" }}>
            {activeCategory === "All" ? "Trending Now" : `Trending in ${activeCategory}`}
          </p>
          <button onClick={() => setActiveTab("Videos")} className="text-xs font-semibold fs-press" style={{ color: "#7c5cfc" }}>See all</button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 fs-stagger">
          {TRENDING.map((v, i) => (
            <div key={i} className="flex gap-3 items-start text-left fs-press">
              <div className="relative rounded-xl overflow-hidden flex-shrink-0" style={{ width: 130, height: 73 }}>
                <MiniVideo src={videoForTitle(v.title)} poster={v.img} title={v.title} duration={v.duration} onOpen={onVideoPress} />
              </div>
              <button onClick={onVideoPress} className="flex-1 text-left">
                <p className="text-sm font-semibold leading-snug" style={{ color: "var(--fs-text)" }}>{v.title}</p>
                <p className="text-xs mt-1" style={{ color: "var(--fs-text-3)" }}>{v.creator}</p>
                <p className="text-xs" style={{ color: "var(--fs-text-3)" }}>{v.views} views</p>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Churches */}
      <div className="explore-churches px-5 mb-6 fs-fade-up">
        <div className="flex items-center justify-between mb-3">
          <p className="font-bold text-base" style={{ color: "var(--fs-text)" }}>Popular Churches</p>
          <button onClick={() => setActiveTab("Churches")} className="text-xs font-semibold fs-press" style={{ color: "#7c5cfc" }}>See all</button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 fs-stagger">
          {CHURCHES.map((ch, i) => (
            <ChurchRow key={i} church={ch} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ChurchRow({ church }: { church: typeof CHURCHES[0] }) {
  const [following, setFollowing] = useState(false);
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-sm" style={{ background: church.color }}>
        {church.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate" style={{ color: "var(--fs-text)" }}>{church.name}</p>
        <p className="text-xs" style={{ color: "var(--fs-text-3)" }}>{church.location} · {church.followers} followers</p>
      </div>
      <button
        onClick={() => setFollowing(!following)}
        className="text-xs font-semibold px-3 py-1.5 rounded-full flex-shrink-0 transition-all fs-press"
        style={following ? { background: "var(--fs-chip)", color: "#7c5cfc" } : { background: "#7c5cfc", color: "#fff" }}
      >
        {following ? "Following" : "Follow"}
      </button>
    </div>
  );
}
