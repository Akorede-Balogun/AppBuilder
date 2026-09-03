import { useState } from "react";

interface Props {
  onComplete: () => void;
}

const interests = [
  "Sermons", "Worship", "Bible Study", "Testimonies", "Christian Music",
  "Podcasts", "Christian Films", "Devotionals", "Theology", "Prayer",
  "Youth", "Kids", "Missions", "Leadership", "Marriage & Family",
];

type Step = "splash" | "welcome" | "signup" | "interests";

export default function OnboardingScreen({ onComplete }: Props) {
  const [step, setStep] = useState<Step>("splash");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggleInterest = (i: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  if (step === "splash") {
    return (
      <div className="relative flex flex-col items-center justify-end h-full pb-12 text-white"
        style={{
          background: "linear-gradient(to bottom, rgba(10,8,20,0.2) 0%, rgba(10,8,20,0.7) 60%, rgba(10,8,20,0.95) 100%)",
        }}>
        <img
          src="https://images.unsplash.com/photo-1528825539566-2bcb5882445c?w=800&h=1000&fit=crop&auto=format"
          alt="Cross on mountain at golden hour"
          className="absolute inset-0 w-full h-full object-cover -z-10"
        />
        <div className="flex flex-col items-center gap-6 px-8">
          <FaithStreamLogo size="lg" light />
          <p className="text-base font-light text-white/80 text-center tracking-wide">
            Built for believers. Powered by faith.
          </p>
          <button
            onClick={() => setStep("welcome")}
            className="w-full py-4 rounded-2xl font-semibold text-base transition-all active:scale-95"
            style={{ background: "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}
          >
            Get Started
          </button>
          <button
            onClick={onComplete}
            className="text-white/70 font-medium text-sm"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  if (step === "welcome") {
    return (
      <div className="flex flex-col h-full bg-white px-6 pt-8 pb-6 overflow-y-auto scrollbar-hide">
        <div className="flex justify-center mb-8">
          <FaithStreamLogo size="md" />
        </div>

        <div className="flex-1 flex flex-col justify-center gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 leading-tight mb-3">
              Welcome to<br />
              <span style={{ color: "#7c5cfc" }}>FaithStream</span>
            </h1>
            <p className="text-gray-500 text-base leading-relaxed">
              A place to watch, share, connect and grow in faith together.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {[
              { icon: "▶", label: "Watch", desc: "Sermons, worship, teachings, podcasts & more." },
              { icon: "💬", label: "Connect", desc: "Chat with believers, join groups and grow together." },
              { icon: "🤝", label: "Collaborate", desc: "Churches & ministries working together to impact the world." },
              { icon: "✚", label: "Create", desc: "Upload, share and inspire through your content." },
            ].map((f) => (
              <div key={f.label} className="flex items-start gap-4 p-4 rounded-2xl" style={{ background: "#f8f7ff" }}>
                <span className="text-2xl mt-0.5">{f.icon}</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{f.label}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-4">
          <button
            onClick={() => setStep("signup")}
            className="w-full py-4 rounded-2xl font-semibold text-white text-base"
            style={{ background: "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}
          >
            Get Started
          </button>
          <button
            onClick={onComplete}
            className="w-full py-4 rounded-2xl font-semibold text-base border-2"
            style={{ color: "#7c5cfc", borderColor: "#7c5cfc" }}
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  if (step === "signup") {
    return (
      <div className="flex flex-col h-full bg-white px-6 pt-6 pb-6 overflow-y-auto scrollbar-hide">
        <button onClick={() => setStep("welcome")} className="self-start p-1 mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </button>

        <h1 className="text-2xl font-bold text-gray-900 mb-1">Create Account</h1>
        <p className="text-gray-500 text-sm mb-6">Join the FaithStream community</p>

        <div className="flex flex-col gap-3 mb-4">
          {[
            { label: "Full Name", placeholder: "James Peterson", type: "text" },
            { label: "Email", placeholder: "james@example.com", type: "email" },
            { label: "Password", placeholder: "••••••••", type: "password" },
            { label: "Confirm Password", placeholder: "••••••••", type: "password" },
          ].map((f) => (
            <div key={f.label}>
              <label className="text-xs font-semibold text-gray-600 mb-1 block">{f.label}</label>
              <input
                type={f.type}
                placeholder={f.placeholder}
                className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all"
                style={{ borderColor: "#e5e7eb", background: "#fafafa" }}
                onFocus={(e) => (e.target.style.borderColor = "#7c5cfc")}
                onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 mb-4">
          <SocialButton icon="G" label="Continue with Google" bg="#fff" border="#e5e7eb" textColor="#374151" />
          <SocialButton icon="🍎" label="Continue with Apple" bg="#000" border="#000" textColor="#fff" />
        </div>

        <p className="text-xs text-gray-400 text-center mb-4">
          By continuing you agree to our{" "}
          <span style={{ color: "#7c5cfc" }} className="font-medium">Terms of Service</span> and{" "}
          <span style={{ color: "#7c5cfc" }} className="font-medium">Privacy Policy</span>
        </p>

        <button
          onClick={() => setStep("interests")}
          className="w-full py-4 rounded-2xl font-semibold text-white text-base"
          style={{ background: "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}
        >
          Create Account
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white px-6 pt-6 pb-6 overflow-y-auto scrollbar-hide">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">What are you interested in?</h1>
        <p className="text-gray-500 text-sm">Select topics to personalize your feed</p>
      </div>

      <div className="flex flex-wrap gap-2 flex-1">
        {interests.map((i) => (
          <button
            key={i}
            onClick={() => toggleInterest(i)}
            className="px-4 py-2 rounded-full text-sm font-medium transition-all active:scale-95"
            style={
              selected.has(i)
                ? { background: "#7c5cfc", color: "#fff" }
                : { background: "#f3f0ff", color: "#7c5cfc" }
            }
          >
            {i}
          </button>
        ))}
      </div>

      <button
        onClick={onComplete}
        disabled={selected.size === 0}
        className="w-full py-4 rounded-2xl font-semibold text-white text-base mt-6 transition-opacity"
        style={{
          background: "linear-gradient(135deg, #7c5cfc, #5b35d5)",
          opacity: selected.size === 0 ? 0.4 : 1,
        }}
      >
        Start Exploring →
      </button>
    </div>
  );
}

function FaithStreamLogo({ size, light }: { size: "sm" | "md" | "lg"; light?: boolean }) {
  const sz = size === "lg" ? 64 : size === "md" ? 48 : 36;
  const textSz = size === "lg" ? "text-3xl" : size === "md" ? "text-2xl" : "text-xl";
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="flex items-center justify-center rounded-2xl"
        style={{ width: sz, height: sz, background: "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}
      >
        <svg width={sz * 0.55} height={sz * 0.55} viewBox="0 0 24 24" fill="none">
          <line x1="12" y1="2" x2="12" y2="22" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <line x1="4" y1="8" x2="20" y2="8" stroke="white" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
      <span className={`${textSz} font-bold ${light ? "text-white" : "text-gray-900"}`}>
        Faith<span style={{ color: light ? "#f5c518" : "#7c5cfc" }}>Stream</span>
      </span>
    </div>
  );
}

function SocialButton({ icon, label, bg, border, textColor }: {
  icon: string; label: string; bg: string; border: string; textColor: string;
}) {
  return (
    <button
      className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border font-medium text-sm transition-all active:scale-95"
      style={{ background: bg, borderColor: border, color: textColor }}
    >
      <span className="font-bold">{icon}</span>
      {label}
    </button>
  );
}
