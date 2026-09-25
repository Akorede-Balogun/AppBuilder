import { useState } from "react";

const CHAT_TABS = ["All", "Unread", "Groups", "Churches"];

const CONVERSATIONS = [
  { name: "Grace Community Church", last: "Pastor: Don't forget about our...", time: "9:41 AM", unread: 3, avatar: "GC", color: "#7c5cfc", online: true },
  { name: "Youth Ministry Group", last: "Jessica: See you all Friday! 🙌", time: "8:15 AM", unread: 2, avatar: "YM", color: "#f5c518", online: false },
  { name: "John Doe", last: "Hey! Can we talk about the collab?", time: "Yesterday", unread: 0, avatar: "JD", color: "#10b981", online: true },
  { name: "Worship Team", last: "Michael: New song practice...", time: "Yesterday", unread: 0, avatar: "WT", color: "#f97316", online: false },
  { name: "Bible Study Group", last: "Sarah: Chapter 4 for this week", time: "May 13", unread: 0, avatar: "BS", color: "#3b82f6", online: false },
  { name: "Collab Project", last: "David: I shared the docs", time: "May 11", unread: 0, avatar: "CP", color: "#8b5cf6", online: false },
  { name: "New Life Ministries", last: "Event registration is open!", time: "May 10", unread: 0, avatar: "NL", color: "#22c55e", online: true },
  { name: "Pastor Michael Smith", last: "Thank you for your support 🙏", time: "May 9", unread: 0, avatar: "PM", color: "#ef4444", online: false },
];

const MESSAGES = [
  { from: "other", text: "Don't forget about our upcoming worship night this Sunday!", time: "9:30 AM" },
  { from: "other", text: "We'd love to see the whole community there 🙏", time: "9:31 AM" },
  { from: "me", text: "We'll definitely be there! Can we bring some friends along?", time: "9:35 AM" },
  { from: "other", text: "Absolutely! The more the merrier. It starts at 6PM", time: "9:36 AM" },
  { from: "me", text: "Amazing, see you Sunday! God bless 🙌", time: "9:38 AM" },
  { from: "other", text: "God bless you too! Looking forward to it ✝️", time: "9:41 AM" },
];

export default function ChatScreen() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchValue, setSearchValue] = useState("");
  const [openChat, setOpenChat] = useState<number | null>(null);
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState(MESSAGES);

  const sendMessage = () => {
    const text = messageText.trim();
    if (!text) return;
    setMessages((current) => [...current, { from: "me", text, time: "Now" }]);
    setMessageText("");
  };

  const visibleConversations = CONVERSATIONS.filter((conversation) => {
    const matchesSearch = `${conversation.name} ${conversation.last}`.toLowerCase().includes(searchValue.toLowerCase());
    const matchesTab =
      activeTab === "All" ||
      (activeTab === "Unread" && conversation.unread > 0) ||
      (activeTab === "Groups" && /group|team|project/i.test(conversation.name)) ||
      (activeTab === "Churches" && /church|ministries/i.test(conversation.name));
    return matchesSearch && matchesTab;
  });

  if (openChat !== null) {
    const conv = CONVERSATIONS[openChat];
    return (
      <div className="chat-screen flex flex-col h-full bg-white">
        {/* Chat header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: "#f3f0ff" }}>
          <button onClick={() => setOpenChat(null)} className="p-1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
          </button>
          <div className="relative">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: conv.color }}>{conv.avatar}</div>
            {conv.online && <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white" style={{ background: "#22c55e" }} />}
          </div>
          <div className="flex-1">
            <p className="font-semibold text-gray-900 text-sm">{conv.name}</p>
            <p className="text-xs" style={{ color: conv.online ? "#22c55e" : "#9ca3af" }}>{conv.online ? "Online" : "Offline"}</p>
          </div>
          <div className="flex gap-2">
            <button className="p-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="2" strokeLinecap="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-4 flex flex-col gap-3">
          <div className="text-center">
            <span className="text-xs text-gray-400 bg-gray-100 px-3 py-1 rounded-full">Today</span>
          </div>
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"} gap-2`}>
              {m.from === "other" && (
                <div className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold self-end" style={{ background: conv.color }}>{conv.avatar[0]}</div>
              )}
              <div
                className="max-w-[75%] px-4 py-2.5 rounded-2xl"
                style={
                  m.from === "me"
                    ? { background: "#7c5cfc", color: "#fff", borderBottomRightRadius: 4 }
                    : { background: "#f5f3ff", color: "#0f0e1a", borderBottomLeftRadius: 4 }
                }
              >
                <p className="text-sm leading-relaxed">{m.text}</p>
                <p className="text-[10px] mt-1 text-right" style={{ color: m.from === "me" ? "rgba(255,255,255,0.6)" : "#9ca3af" }}>{m.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t flex items-center gap-3" style={{ borderColor: "#f3f0ff" }}>
          <button className="p-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
            </svg>
          </button>
          <div className="flex-1 relative">
            <input
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              placeholder="Message…"
              className="w-full px-4 py-2.5 rounded-2xl text-sm outline-none"
              style={{ background: "#f5f3ff", color: "#0f0e1a" }}
            />
          </div>
          <button
            onClick={sendMessage}
            aria-label="Send message"
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all active:scale-95"
            style={{ background: messageText ? "#7c5cfc" : "#f3f0ff" }}
          >
            {messageText ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round">
                <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" /><path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" />
              </svg>
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-screen flex flex-col h-full bg-white overflow-y-auto scrollbar-hide">
      {/* Header */}
      <div className="px-5 pt-5 pb-3">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">Chats</h1>
          <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#f3f0ff" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="Search chats…"
            className="w-full pl-10 pr-4 py-3 rounded-2xl text-sm outline-none"
            style={{ background: "#f5f3ff" }}
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 px-5 pb-4 overflow-x-auto scrollbar-hide">
        {CHAT_TABS.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className="flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium"
            style={activeTab === t ? { background: "#7c5cfc", color: "#fff" } : { background: "#f3f0ff", color: "#7c5cfc" }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Conversation list */}
      <div className="flex flex-col">
        {visibleConversations.map((conv) => {
          const i = CONVERSATIONS.indexOf(conv);
          return (
          <button
            key={i}
            onClick={() => setOpenChat(i)}
            className="flex items-center gap-3 px-5 py-3 transition-colors hover:bg-gray-50 active:bg-gray-100 text-left"
          >
            <div className="relative flex-shrink-0">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: conv.color }}>{conv.avatar}</div>
              {conv.online && <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white" style={{ background: "#22c55e" }} />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between">
                <p className="font-semibold text-gray-900 text-sm truncate">{conv.name}</p>
                <span className="text-[10px] text-gray-400 flex-shrink-0 ml-2">{conv.time}</span>
              </div>
              <p className="text-xs text-gray-400 truncate mt-0.5">{conv.last}</p>
            </div>
            {conv.unread > 0 && (
              <div className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0" style={{ background: "#7c5cfc" }}>
                {conv.unread}
              </div>
            )}
          </button>
          );
        })}
        {visibleConversations.length === 0 && (
          <div className="px-5 py-16 text-center text-sm text-gray-400">No conversations match your filters.</div>
        )}
      </div>
    </div>
  );
}
