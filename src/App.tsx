"use client";

import { useState } from "react";
import OnboardingScreen from "./screens/OnboardingScreen";
import HomeScreen from "./screens/HomeScreen";
import ExploreScreen from "./screens/ExploreScreen";
import VideoScreen from "./screens/VideoScreen";
import ChatScreen from "./screens/ChatScreen";
import ProfileScreen from "./screens/ProfileScreen";
import CreateScreen from "./screens/CreateScreen";
import BottomNav from "./components/BottomNav";
import MiniVideo, { stockVideoAt } from "./components/MiniVideo";
import { ThemeProvider, ThemeToggle, useTheme } from "./theme";
import { UserProvider } from "./user";

export type Screen =
  | "onboarding"
  | "home"
  | "explore"
  | "video"
  | "chat"
  | "profile"
  | "create";

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <AppShell />
      </UserProvider>
    </ThemeProvider>
  );
}

function AppShell() {
  const { theme } = useTheme();
  const [screen, setScreen] = useState<Screen>("onboarding");
  const [activeTab, setActiveTab] = useState<"home" | "explore" | "chat" | "profile">("home");
  const [chatThreadOpen, setChatThreadOpen] = useState(false);

  const showNav = screen !== "onboarding";
  const showDesktopRail = screen === "home" || screen === "explore" || screen === "profile";

  const navigate = (s: Screen) => {
    setScreen(s);
    if (s !== "chat") setChatThreadOpen(false);
    if (s === "home" || s === "explore" || s === "chat" || s === "profile") {
      setActiveTab(s as typeof activeTab);
    }
  };

  const handleTabPress = (tab: "home" | "explore" | "chat" | "profile") => {
    setActiveTab(tab);
    setScreen(tab);
  };

  return (
    <div className="app-canvas" data-theme={theme}>
      <div className="app-frame" data-chat-thread={chatThreadOpen}>
        <ThemeToggle />
        {/* Status bar */}
        <div
          className="mobile-status-bar flex-shrink-0 flex items-center justify-between px-6 pt-3 pb-1 text-xs font-semibold"
          style={{ color: screen === "video" ? "#fff" : "var(--fs-text)", background: "transparent", position: "absolute", top: 0, left: 0, right: 0, zIndex: 50 }}
        >
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <SignalIcon />
            <WifiIcon />
            <BatteryIcon />
          </div>
        </div>

        {/* Screen content */}
        <main className="app-content" data-screen={screen}>
          {screen === "onboarding" && (
            <OnboardingScreen onComplete={() => navigate("home")} />
          )}
          {screen === "home" && (
            <HomeScreen onVideoPress={() => navigate("video")} onProfilePress={() => navigate("profile")} />
          )}
          {screen === "explore" && (
            <ExploreScreen onVideoPress={() => navigate("video")} />
          )}
          {screen === "video" && (
            <VideoScreen onBack={() => navigate("home")} />
          )}
          {screen === "chat" && <ChatScreen onThreadChange={setChatThreadOpen} />}
          {screen === "profile" && <ProfileScreen onVideoPress={() => navigate("video")} />}
          {screen === "create" && (
            <CreateScreen onBack={() => navigate("home")} />
          )}
        </main>

        {/* Bottom nav */}
        {showNav && (
          <BottomNav
            activeTab={activeTab}
            onTabPress={handleTabPress}
            onCreatePress={() => navigate("create")}
          />
        )}
        {showDesktopRail && (
          <aside className="desktop-discovery-rail" aria-label="FaithStream highlights">
            <div className="desktop-rail-intro">
              <span className="desktop-rail-eyebrow">Your community</span>
              <p>Grow in faith, together.</p>
              <span>Discover live worship, thoughtful teaching, and conversations from churches you follow.</span>
            </div>

            <div className="desktop-rail-section">
              <div className="desktop-rail-heading">
                <p>Live now</p>
                <span>1.2K watching</span>
              </div>
              <div className="desktop-live-card fs-press">
                <MiniVideo
                  src={stockVideoAt(20)}
                  poster="https://images.unsplash.com/photo-1769755409781-9e8924c57362?w=640&h=420&fit=crop&auto=format"
                  title="Sunday Live Service"
                  badge="LIVE"
                  onOpen={() => navigate("video")}
                />
                <span className="desktop-live-copy">
                  <strong>Sunday Live Service</strong>
                  <small>Grace Community Church</small>
                </span>
              </div>
            </div>

            <div className="desktop-rail-section">
              <div className="desktop-rail-heading">
                <p>Upcoming</p>
                <span>This week</span>
              </div>
              <div className="desktop-event-list">
                <div className="desktop-event">
                  <span className="desktop-event-date"><strong>24</strong><small>MAY</small></span>
                  <span><strong>Youth Revival Night</strong><small>7:00 PM · Hope Church</small></span>
                </div>
                <div className="desktop-event">
                  <span className="desktop-event-date"><strong>28</strong><small>MAY</small></span>
                  <span><strong>United Worship Night</strong><small>6:30 PM · Online</small></span>
                </div>
              </div>
            </div>

            <div className="desktop-rail-verse">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 4h9a3 3 0 013 3v13H8a2 2 0 01-2-2V4z" stroke="currentColor" strokeWidth="1.8" />
                <path d="M6 17h9a3 3 0 013 3M10 8h4M10 11h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <p>“Let all that you do be done in love.”</p>
              <span>1 Corinthians 16:14</span>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

function SignalIcon() {
  return (
    <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
      <rect x="0" y="6" width="3" height="6" rx="1" />
      <rect x="4.5" y="4" width="3" height="8" rx="1" />
      <rect x="9" y="2" width="3" height="10" rx="1" />
      <rect x="13.5" y="0" width="3" height="12" rx="1" />
    </svg>
  );
}
function WifiIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 24 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M2 6C6.5 1.5 17.5 1.5 22 6" />
      <path d="M5 10c3.5-3.5 10.5-3.5 14 0" />
      <path d="M8.5 14c1.5-1.5 6.5-1.5 7 0" />
      <circle cx="12" cy="17" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
function BatteryIcon() {
  return (
    <svg width="25" height="12" viewBox="0 0 25 12" fill="currentColor">
      <rect x="0" y="1" width="21" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <rect x="22" y="4" width="2.5" height="4" rx="1" />
      <rect x="1.5" y="2.5" width="16" height="7" rx="1.5" />
    </svg>
  );
}
