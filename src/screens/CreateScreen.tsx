import { useState } from "react";
import Image from "next/image";
import { STOCK_VIDEOS } from "../components/MiniVideo";

interface Props {
  onBack: () => void;
}

type CreateStep = "menu" | "upload" | "details" | "live";

export default function CreateScreen({ onBack }: Props) {
  const [step, setStep] = useState<CreateStep>("menu");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Sermons");
  const [tags, setTags] = useState("");
  const [visibility, setVisibility] = useState("Public");
  const [liveTitle, setLiveTitle] = useState("");
  const [isLive, setIsLive] = useState(false);

  const startUpload = () => {
    setUploading(true);
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setUploading(false);
        setStep("details");
      }
      setUploadProgress(Math.min(p, 100));
    }, 200);
  };

  if (step === "menu") {
    return (
      <div className="create-screen flex flex-col h-full overflow-y-auto scrollbar-hide bottom-safe" style={{ background: "var(--fs-bg)" }}>
        <div className="create-header flex items-center gap-3 px-5 pt-5 pb-4 fs-fade-down">
          <button onClick={onBack} className="p-1 fs-press">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="2.5" strokeLinecap="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold" style={{ color: "var(--fs-text)" }}>Upload Content</h1>
        </div>

        <div className="px-5 pb-8">
          <p className="text-sm mb-6 fs-fade-in" style={{ color: "var(--fs-text-3)" }}>What would you like to share?</p>

          <div className="fs-stagger">
            {[
              { icon: "🎬", label: "Upload Video", desc: "Share sermons, teaching & worship", action: () => { setStep("upload"); startUpload(); } },
              { icon: "🔴", label: "Go Live", desc: "Stream in real-time to your community", action: () => setStep("live") },
              { icon: "🎵", label: "Upload Audio", desc: "Share music, podcasts & prayers", action: onBack },
              { icon: "🖼️", label: "Upload Image", desc: "Share photos & graphics", action: onBack },
              { icon: "📄", label: "Upload Document", desc: "Study guides, devotionals & more", action: onBack },
            ].map((opt) => (
              <button
                key={opt.label}
                onClick={opt.action}
                className="w-full flex items-center gap-4 p-4 mb-3 rounded-2xl border transition-all active:scale-98 text-left fs-press"
                style={{ borderColor: "var(--fs-border-soft)", background: "var(--fs-card)" }}
              >
                <span className="text-3xl">{opt.icon}</span>
                <div>
                  <p className="font-semibold text-sm" style={{ color: "var(--fs-text)" }}>{opt.label}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--fs-text-3)" }}>{opt.desc}</p>
                </div>
                <svg className="ml-auto" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" style={{ color: "var(--fs-text-3)" }}>
                  <polyline points="9,18 15,12 9,6" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === "live") {
    return (
      <div className="create-screen flex flex-col h-full overflow-y-auto scrollbar-hide bottom-safe" style={{ background: "var(--fs-bg)" }}>
        <div className="create-header flex items-center gap-3 px-5 pt-5 pb-4 fs-fade-down">
          <button onClick={() => setStep("menu")} className="p-1 fs-press" aria-label="Back to create options">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="2.5" strokeLinecap="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
          </button>
          <div>
            <h1 className="text-xl font-bold" style={{ color: "var(--fs-text)" }}>Go Live</h1>
            <p className="text-xs" style={{ color: "var(--fs-text-3)" }}>Preview your stream before broadcasting</p>
          </div>
        </div>

        <div className="px-5 pb-8 flex flex-col gap-4 fs-stagger">
          <div className="relative overflow-hidden rounded-2xl bg-black fs-scale-in" style={{ aspectRatio: "16/9" }}>
            <video
              className="h-full w-full object-cover"
              src={STOCK_VIDEOS[1]}
              poster="https://images.unsplash.com/photo-1570786032462-2efc3ca8fccd?w=1280&h=720&fit=crop&auto=format"
              autoPlay
              muted
              loop
              playsInline
              controls
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
            <div className="absolute left-3 top-3 flex items-center gap-2">
              <span className="rounded-full bg-red-500 px-2.5 py-1 text-[10px] font-bold text-white">
                {isLive ? "LIVE" : "PREVIEW"}
              </span>
              {isLive && <span className="rounded-full bg-black/50 px-2.5 py-1 text-[10px] text-white">1,248 watching</span>}
            </div>
            <p className="absolute bottom-3 left-3 right-3 text-sm font-semibold text-white">
              {liveTitle || "Your livestream title will appear here"}
            </p>
          </div>

          <Field label="Stream title" value={liveTitle} onChange={setLiveTitle} placeholder="Sunday Worship Experience" />
          <Field label="Description" value={description} onChange={setDescription} placeholder="Tell your community what this stream is about." multiline />

          <div>
            <label className="text-xs font-semibold mb-1.5 block" style={{ color: "var(--fs-text-2)" }}>Audience</label>
            <div className="grid grid-cols-3 gap-2">
              {["Public", "Followers", "Private"].map((option) => (
                <button
                  key={option}
                  onClick={() => setVisibility(option)}
                  className="rounded-xl border py-2.5 text-xs font-semibold fs-press"
                  style={visibility === option ? { background: "#7c5cfc", borderColor: "#7c5cfc", color: "#fff" } : { borderColor: "var(--fs-border)", color: "var(--fs-text-2)", background: "var(--fs-card)" }}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <button
            disabled={!liveTitle.trim()}
            onClick={() => setIsLive((current) => !current)}
            className="w-full rounded-2xl py-3.5 text-sm font-semibold text-white transition-all disabled:opacity-40 fs-fade-up fs-press"
            style={{ background: isLive ? "#ef4444" : "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}
          >
            {isLive ? "End Stream" : "Start Live"}
          </button>
          {isLive && (
            <div className="rounded-2xl border border-red-100 bg-red-50 p-4 text-center fs-fade-in">
              <p className="text-sm font-semibold text-red-600">You are live</p>
              <p className="mt-1 text-xs text-red-400">Your community has been notified.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (step === "upload") {
    return (
      <div className="create-screen flex flex-col h-full items-center justify-center px-8" style={{ background: "var(--fs-bg)" }}>
        <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6 fs-scale-in" style={{ background: "var(--fs-chip)" }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="1.5" strokeLinecap="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
          </svg>
        </div>
        <h2 className="text-xl font-bold mb-2 fs-fade-up" style={{ color: "var(--fs-text)" }}>Uploading…</h2>
        <p className="text-sm mb-8 text-center fs-fade-up" style={{ color: "var(--fs-text-3)" }}>Sunday_Service_May2024.mp4</p>
        <div className="w-full h-2.5 rounded-full mb-3" style={{ background: "var(--fs-chip)" }}>
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{ width: `${uploadProgress}%`, background: "linear-gradient(90deg, #7c5cfc, #5b35d5)" }}
          />
        </div>
        <p className="text-sm font-semibold" style={{ color: "#7c5cfc" }}>{Math.round(uploadProgress)}%</p>
        {uploading && <p className="text-xs mt-2" style={{ color: "var(--fs-text-3)" }}>Processing video…</p>}
      </div>
    );
  }

  return (
    <div className="create-screen flex flex-col h-full overflow-y-auto scrollbar-hide bottom-safe" style={{ background: "var(--fs-bg)" }}>
      <div className="create-header flex items-center gap-3 px-5 pt-5 pb-4 border-b fs-fade-down" style={{ borderColor: "var(--fs-border-soft)" }}>
        <button onClick={() => setStep("menu")} className="p-1 fs-press">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="2.5" strokeLinecap="round">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold" style={{ color: "var(--fs-text)" }}>Upload Video</h1>
      </div>

      <div className="px-5 py-4 flex flex-col gap-4 fs-stagger">
        {/* Thumbnail */}
        <div className="relative w-full rounded-2xl overflow-hidden fs-scale-in" style={{ aspectRatio: "16/9", background: "var(--fs-chip)" }}>
          <Image
            src="https://images.unsplash.com/photo-1769755409781-9e8924c57362?w=800&h=450&fit=crop&auto=format"
            alt="Worship service thumbnail"
            fill
            sizes="(min-width: 768px) 640px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.3)" }}>
            <span className="text-white text-sm font-semibold bg-black/50 px-4 py-2 rounded-xl">Change thumbnail</span>
          </div>
        </div>

        {/* Fields */}
        <Field label="Title" value={title} onChange={setTitle} placeholder="Walking in God's Purpose" />
        <Field label="Description" value={description} onChange={setDescription} placeholder="A message about discovering and fulfilling God's purpose for your life." multiline />

        {/* Category */}
        <div>
          <label className="text-xs font-semibold mb-1.5 block" style={{ color: "var(--fs-text-2)" }}>Category</label>
          <div className="flex flex-wrap gap-2">
            {["Sermons", "Worship", "Bible Study", "Testimony", "Prayer"].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-all fs-press"
                style={category === c ? { background: "#7c5cfc", color: "#fff" } : { background: "var(--fs-chip)", color: "#7c5cfc" }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Tags */}
        <Field label="Tags" value={tags} onChange={setTags} placeholder="Faith, Purpose, God's Plan" />

        {/* Visibility */}
        <div>
          <label className="text-xs font-semibold mb-1.5 block" style={{ color: "var(--fs-text-2)" }}>Visibility</label>
          <div className="flex gap-2">
            {["Public", "Followers", "Private"].map((v) => (
              <button
                key={v}
                onClick={() => setVisibility(v)}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all border fs-press"
                style={visibility === v ? { background: "#7c5cfc", color: "#fff", borderColor: "#7c5cfc" } : { background: "var(--fs-card)", color: "var(--fs-text)", borderColor: "var(--fs-border)" }}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* Toggle options */}
        {[
          { label: "Allow Comments", defaultOn: true },
          { label: "Allow Downloads", defaultOn: false },
        ].map((opt) => (
          <ToggleRow key={opt.label} label={opt.label} defaultOn={opt.defaultOn} />
        ))}

        {/* Action buttons */}
        <div className="flex gap-3 pt-2 pb-6 fs-fade-up">
          <button className="flex-1 py-3.5 rounded-2xl border font-semibold text-sm fs-press" style={{ borderColor: "var(--fs-border)", color: "var(--fs-text)", background: "var(--fs-card)" }}>
            Save Draft
          </button>
          <button
            onClick={onBack}
            className="flex-1 py-3.5 rounded-2xl font-semibold text-white text-sm fs-press"
            style={{ background: "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}
          >
            Publish
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, multiline }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder: string; multiline?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-semibold mb-1.5 block" style={{ color: "var(--fs-text-2)" }}>{label}</label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className="w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none"
          style={{ borderColor: "var(--fs-border)", background: "var(--fs-input-bg)", color: "var(--fs-text)" }}
          onFocus={(e) => (e.target.style.borderColor = "#7c5cfc")}
          onBlur={(e) => (e.target.style.borderColor = "var(--fs-border)")}
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
          style={{ borderColor: "var(--fs-border)", background: "var(--fs-input-bg)", color: "var(--fs-text)" }}
          onFocus={(e) => (e.target.style.borderColor = "#7c5cfc")}
          onBlur={(e) => (e.target.style.borderColor = "var(--fs-border)")}
        />
      )}
    </div>
  );
}

function ToggleRow({ label, defaultOn }: { label: string; defaultOn: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium" style={{ color: "var(--fs-text-2)" }}>{label}</span>
      <button
        onClick={() => setOn(!on)}
        className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors fs-press"
        style={{ background: on ? "#7c5cfc" : "var(--fs-border)" }}
      >
        <span
          className="inline-block h-5 w-5 rounded-full bg-white shadow transition-transform"
          style={{ transform: on ? "translateX(22px)" : "translateX(2px)" }}
        />
      </button>
    </div>
  );
}
