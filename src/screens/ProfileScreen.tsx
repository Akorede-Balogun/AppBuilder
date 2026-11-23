import { useState } from "react";
import { useUser, initialsOf } from "../user";
import MiniVideo, { stockVideoAt } from "../components/MiniVideo";

interface Props {
  onVideoPress: () => void;
}

const PROFILE_TABS = ["Videos", "Shorts", "Playlists", "Liked"];

const USER_VIDEOS = [
  { title: "Sunday Worship Reflection", img: "https://images.unsplash.com/photo-1769755409781-9e8924c57362?w=300&h=170&fit=crop&auto=format", views: "12K", duration: "15:30" },
  { title: "Faith for the Journey", img: "https://images.unsplash.com/photo-1528825539566-2bcb5882445c?w=300&h=170&fit=crop&auto=format", views: "8.4K", duration: "22:10" },
  { title: "Choosing Hope Today", img: "https://images.unsplash.com/photo-1558518665-aa41dba55e2c?w=300&h=170&fit=crop&auto=format", views: "5.1K", duration: "9:45" },
  { title: "Purpose in Every Season", img: "https://images.unsplash.com/photo-1651212332505-300a7539a5cc?w=300&h=170&fit=crop&auto=format", views: "3.2K", duration: "18:20" },
  { title: "A Life of Prayer", img: "https://images.unsplash.com/photo-1744479534061-436c4f2f2ad0?w=300&h=170&fit=crop&auto=format", views: "6.7K", duration: "31:05" },
  { title: "Songs of Gratitude", img: "https://images.unsplash.com/photo-1620495137036-fccf4af581bf?w=300&h=170&fit=crop&auto=format", views: "2.9K", duration: "12:18" },
];

export default function ProfileScreen({ onVideoPress }: Props) {
  const { user, initials, updateUser } = useUser();
  const [activeTab, setActiveTab] = useState("Videos");
  const [showSettings, setShowSettings] = useState(false);
  const [editing, setEditing] = useState(false);
  const visibleVideos =
    activeTab === "Shorts"
      ? USER_VIDEOS.slice(0, 4)
      : activeTab === "Playlists"
        ? USER_VIDEOS.slice(1, 5)
        : activeTab === "Liked"
          ? USER_VIDEOS.slice(2)
          : USER_VIDEOS;

  if (showSettings) {
    return <SettingsView onBack={() => setShowSettings(false)} />;
  }

  if (editing) {
    return <EditProfileView onClose={() => setEditing(false)} />;
  }

  return (
    <div className="profile-screen flex flex-col h-full overflow-y-auto scrollbar-hide bottom-safe" style={{ background: "var(--fs-bg)" }}>
      {/* Header */}
      <div className="screen-header profile-header flex items-center justify-between px-5 pt-5 pb-3 fs-fade-down">
        <h1 className="text-xl font-bold" style={{ color: "var(--fs-text)" }}>Profile</h1>
        <button onClick={() => setShowSettings(true)} className="p-2 fs-press">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ color: "var(--fs-text-2)" }}>
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
          </svg>
        </button>
      </div>

      {/* Profile hero */}
      <div className="profile-hero px-5 pb-5">
        <div className="flex items-start gap-4 mb-4 fs-scale-in">
          <div className="relative">
            <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold" style={{ background: "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}>
              {initials}
            </div>
            <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full border-2 flex items-center justify-center" style={{ background: "#22c55e", borderColor: "var(--fs-card)" }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="#fff"><path d="M20 6L9 17l-5-5" stroke="#fff" strokeWidth="3" strokeLinecap="round" /></svg>
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold" style={{ color: "var(--fs-text)" }}>{user.name}</h2>
            <p className="text-sm" style={{ color: "var(--fs-text-3)" }}>@{user.username}</p>
            <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--fs-text-2)" }}>
              {user.bio}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-6 mb-4 fs-fade-up">
          {[
            { label: "Following", value: "245" },
            { label: "Followers", value: "1.2K" },
            { label: "Videos", value: "120" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center">
              <span className="text-lg font-bold" style={{ color: "var(--fs-text)" }}>{s.value}</span>
              <span className="text-xs" style={{ color: "var(--fs-text-3)" }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2 fs-fade-up">
          <button onClick={() => setEditing(true)} className="flex-1 py-2.5 rounded-xl font-semibold text-sm text-white transition-all fs-press" style={{ background: "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}>
            Edit Profile
          </button>
          <button className="flex-1 py-2.5 rounded-xl border font-semibold text-sm transition-all fs-press" style={{ borderColor: "var(--fs-border)", color: "var(--fs-text-2)" }}>
            Share Profile
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b px-5" style={{ borderColor: "var(--fs-border-soft)" }}>
        {PROFILE_TABS.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className="flex-1 py-3 text-sm font-semibold border-b-2 transition-all fs-press"
            style={
              activeTab === t
                ? { borderColor: "#7c5cfc", color: "#7c5cfc" }
                : { borderColor: "transparent", color: "var(--fs-text-3)" }
            }
          >
            {t}
          </button>
        ))}
      </div>

      {/* Video grid */}
      <div className="profile-video-grid grid grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-0.5 flex-1 fs-stagger">
        {visibleVideos.map((v, i) => (
          <div key={`${activeTab}-${i}`} className="relative fs-press" style={{ aspectRatio: activeTab === "Shorts" ? "9/16" : "16/10" }}>
            <MiniVideo
              src={stockVideoAt(i + PROFILE_TABS.indexOf(activeTab) * 6)}
              poster={v.img}
              title={v.title}
              duration={v.duration}
              onOpen={onVideoPress}
            />
            <span className="absolute bottom-2 left-2 text-white text-[10px] font-semibold" style={{ pointerEvents: "none", zIndex: 3 }}>{v.views} views</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EditProfileView({ onClose }: { onClose: () => void }) {
  const { user, updateUser } = useUser();
  const [name, setName] = useState(user.name);
  const [username, setUsername] = useState(user.username);
  const [bio, setBio] = useState(user.bio);

  const save = () => {
    updateUser({
      name: name.trim() || user.name,
      username: username.trim().replace(/^@/, "") || user.username,
      bio: bio.trim(),
    });
    onClose();
  };

  const field = {
    background: "var(--fs-input-bg)",
    color: "var(--fs-text)",
    borderColor: "var(--fs-border)",
  } as const;

  return (
    <div className="profile-subview flex flex-col h-full overflow-y-auto scrollbar-hide bottom-safe" style={{ background: "var(--fs-bg)" }}>
      <div className="screen-header profile-subview-header flex items-center justify-between px-5 pt-5 pb-4 fs-fade-down">
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-1 fs-press" aria-label="Cancel">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ color: "var(--fs-text-2)" }}>
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <h1 className="text-xl font-bold" style={{ color: "var(--fs-text)" }}>Edit Profile</h1>
        </div>
        <button onClick={save} className="px-4 py-2 rounded-full text-sm font-semibold text-white fs-press" style={{ background: "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}>
          Save
        </button>
      </div>

      {/* Avatar preview */}
      <div className="flex flex-col items-center gap-2 mb-6 fs-scale-in">
        <div className="w-24 h-24 rounded-full flex items-center justify-center text-white text-3xl font-bold" style={{ background: "linear-gradient(135deg, #7c5cfc, #5b35d5)", boxShadow: "0 12px 30px rgba(124,92,252,0.4)" }}>
          {initialsOf(name)}
        </div>
        <p className="text-xs" style={{ color: "var(--fs-text-3)" }}>Avatar updates from your name</p>
      </div>

      <div className="px-5 flex flex-col gap-4 fs-stagger">
        <div>
          <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--fs-text-2)" }}>Full Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 rounded-xl border text-sm outline-none" style={field} placeholder="MR WILLZ" />
        </div>
        <div>
          <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--fs-text-2)" }}>Username</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm" style={{ color: "var(--fs-text-3)" }}>@</span>
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full pl-8 pr-4 py-3 rounded-xl border text-sm outline-none" style={field} placeholder="mrwillz" />
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--fs-text-2)" }}>Bio</label>
          <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={4} className="w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none" style={field} placeholder="Tell the community about yourself" />
        </div>
      </div>
    </div>
  );
}

const SETTINGS_SECTIONS = [
  { label: "Account", icon: "👤", items: ["Personal information", "Password", "Connected accounts"] },
  { label: "Privacy", icon: "🔒", items: ["Account visibility", "Messaging permissions", "Activity status"] },
  { label: "Notifications", icon: "🔔", items: ["Push notifications", "Email notifications", "Live notifications"] },
  { label: "Playback", icon: "▶️", items: ["Autoplay", "Video quality", "Captions"] },
  { label: "Language", icon: "🌐", items: ["App language", "Content language"] },
  { label: "Support", icon: "💬", items: ["Help Center", "Contact Support", "Report a problem"] },
  { label: "About", icon: "ℹ️", items: ["Terms", "Privacy", "Community Guidelines"] },
];

function SettingsView({ onBack }: { onBack: () => void }) {
  return (
    <div className="profile-subview flex flex-col h-full overflow-y-auto scrollbar-hide bottom-safe" style={{ background: "var(--fs-bg)" }}>
      <div className="screen-header profile-subview-header flex items-center gap-3 px-5 pt-5 pb-4 fs-fade-down">
        <button onClick={onBack} className="p-1 fs-press">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ color: "var(--fs-text-2)" }}>
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold" style={{ color: "var(--fs-text)" }}>Settings</h1>
      </div>

      <div className="px-5 fs-stagger">
        {SETTINGS_SECTIONS.map((section) => (
          <div key={section.label} className="mb-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-base">{section.icon}</span>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--fs-text-3)" }}>{section.label}</p>
            </div>
            <div className="rounded-2xl border overflow-hidden" style={{ borderColor: "var(--fs-border-soft)", background: "var(--fs-card)" }}>
              {section.items.map((item, i) => (
                <div key={item}>
                  <button className="w-full flex items-center justify-between px-4 py-3.5 text-left transition-colors fs-press">
                    <span className="text-sm font-medium" style={{ color: "var(--fs-text-2)" }}>{item}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ color: "var(--fs-text-3)" }}>
                      <polyline points="9,18 15,12 9,6" />
                    </svg>
                  </button>
                  {i < section.items.length - 1 && <div className="mx-4 h-px" style={{ background: "var(--fs-border-soft)" }} />}
                </div>
              ))}
            </div>
          </div>
        ))}

        <button className="w-full py-3.5 mb-6 rounded-2xl font-semibold text-sm fs-press" style={{ background: "#fff0f0", color: "#ef4444" }}>
          Sign Out
        </button>
      </div>
    </div>
  );
}
