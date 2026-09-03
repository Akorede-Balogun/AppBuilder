import { useState } from "react";
import OnboardingScreen from "./screens/OnboardingScreen";
import HomeScreen from "./screens/HomeScreen";
import ExploreScreen from "./screens/ExploreScreen";
import VideoScreen from "./screens/VideoScreen";
import ChatScreen from "./screens/ChatScreen";
import ProfileScreen from "./screens/ProfileScreen";
import CreateScreen from "./screens/CreateScreen";
import BottomNav from "./components/BottomNav";

export type Screen =
  | "onboarding"
  | "home"
  | "explore"
  | "video"
  | "chat"
  | "profile"
  | "create";

export default function App() {
  const [screen, setScreen] = useState<Screen>("onboarding");
  const [activeTab, setActiveTab] = useState<"home" | "explore" | "chat" | "profile">("home");

  const showNav = screen !== "onboarding" && screen !== "video" && screen !== "create";

  const navigate = (s: Screen) => {
    setScreen(s);
    if (s === "home" || s === "explore" || s === "chat" || s === "profile") {
      setActiveTab(s as typeof activeTab);
    }
  };

  const handleTabPress = (tab: "home" | "explore" | "chat" | "profile") => {
    setActiveTab(tab);
    setScreen(tab);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #1a0a3e 0%, #2d1265 40%, #0f0824 100%)" }}>
      {/* Phone frame */}
      <div
        className="relative flex flex-col overflow-hidden shadow-2xl"
        style={{
          width: 390,
          height: 844,
          borderRadius: 44,
          background: "#ffffff",
          border: "10px solid #1a1a2e",
          boxShadow: "0 0 0 2px #333, 0 40px 80px rgba(0,0,0,0.6)",
        }}
      >
        {/* Status bar */}
        <div
          className="flex-shrink-0 flex items-center justify-between px-6 pt-3 pb-1 text-xs font-semibold"
          style={{ color: screen === "video" ? "#fff" : "#0f0e1a", background: screen === "video" ? "transparent" : "transparent", position: "absolute", top: 0, left: 0, right: 0, zIndex: 50 }}
        >
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <SignalIcon />
            <WifiIcon />
            <BatteryIcon />
          </div>
        </div>

        {/* Screen content */}
        <div className="flex-1 overflow-hidden relative" style={{ paddingTop: 20 }}>
          {screen === "onboarding" && (
            <OnboardingScreen onComplete={() => navigate("home")} />
          )}
          {screen === "home" && (
            <HomeScreen onVideoPress={() => navigate("video")} />
          )}
          {screen === "explore" && (
            <ExploreScreen onVideoPress={() => navigate("video")} />
          )}
          {screen === "video" && (
            <VideoScreen onBack={() => navigate("home")} />
          )}
          {screen === "chat" && <ChatScreen />}
          {screen === "profile" && <ProfileScreen onVideoPress={() => navigate("video")} />}
          {screen === "create" && (
            <CreateScreen onBack={() => navigate("home")} />
          )}
        </div>

        {/* Bottom nav */}
        {showNav && (
          <BottomNav
            activeTab={activeTab}
            onTabPress={handleTabPress}
            onCreatePress={() => navigate("create")}
          />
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
