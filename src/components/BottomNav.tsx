type Tab = "home" | "explore" | "chat" | "profile";

interface Props {
  activeTab: Tab;
  onTabPress: (tab: Tab) => void;
  onCreatePress: () => void;
}

export default function BottomNav({ activeTab, onTabPress, onCreatePress }: Props) {
  const purple = "#7c5cfc";
  const inactive = "#9ca3af";

  return (
    <div
      className="primary-navigation flex-shrink-0 flex items-end justify-between px-3 pb-5 pt-3 border-t"
      style={{ borderColor: "var(--fs-border)", background: "var(--fs-nav-bg)", overflow: "visible" }}
    >
      <div className="desktop-brand">
        <div className="desktop-brand-mark">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 3v18M5 9h14" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
        <span>Faith<strong>Stream</strong></span>
      </div>
      <TabButton
        label="Home"
        active={activeTab === "home"}
        onPress={() => onTabPress("home")}
        activeColor={purple}
        inactiveColor={inactive}
        icon={<HomeIcon />}
      />
      <TabButton
        label="Explore"
        active={activeTab === "explore"}
        onPress={() => onTabPress("explore")}
        activeColor={purple}
        inactiveColor={inactive}
        icon={<ExploreIcon />}
      />

      {/* Create FAB */}
      <div className="create-navigation-slot flex-1 flex justify-center">
        <button
          onClick={onCreatePress}
          className="create-navigation-button flex items-center justify-center rounded-full shadow-lg transition-transform active:scale-95"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>Create</span>
        </button>
      </div>

      <TabButton
        label="Chat"
        active={activeTab === "chat"}
        onPress={() => onTabPress("chat")}
        activeColor={purple}
        inactiveColor={inactive}
        icon={<ChatIcon />}
      />
      <TabButton
        label="Profile"
        active={activeTab === "profile"}
        onPress={() => onTabPress("profile")}
        activeColor={purple}
        inactiveColor={inactive}
        icon={<ProfileIcon />}
      />
    </div>
  );
}

function TabButton({ label, active, onPress, activeColor, inactiveColor, icon }: {
  label: string; active: boolean; onPress: () => void;
  activeColor: string; inactiveColor: string; icon: React.ReactNode;
}) {
  return (
    <button
      onClick={onPress}
      className="navigation-tab flex-1 flex flex-col items-center justify-end gap-1 transition-all active:scale-95"
      style={{ color: active ? activeColor : inactiveColor }}
    >
      <div style={{ color: active ? activeColor : inactiveColor }}>{icon}</div>
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

function HomeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9,22 9,12 15,12 15,22" />
    </svg>
  );
}
function ExploreIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}
function ChatIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  );
}
function ProfileIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
