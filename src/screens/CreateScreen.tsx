import { useState } from "react";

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
      <div className="flex flex-col h-full bg-white">
        <div className="flex items-center gap-3 px-5 pt-5 pb-4">
          <button onClick={onBack} className="p-1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
          </button>
          <h1 className="text-xl font-bold text-gray-900">Upload Content</h1>
        </div>

        <div className="px-5">
          <p className="text-sm text-gray-400 mb-6">What would you like to share?</p>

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
              className="w-full flex items-center gap-4 p-4 mb-3 rounded-2xl border transition-all active:scale-98 text-left"
              style={{ borderColor: "#f3f0ff" }}
            >
              <span className="text-3xl">{opt.icon}</span>
              <div>
                <p className="font-semibold text-gray-900 text-sm">{opt.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{opt.desc}</p>
              </div>
              <svg className="ml-auto" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round">
                <polyline points="9,18 15,12 9,6" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (step === "live") {
    return (
      <div className="create-screen flex flex-col h-full bg-white overflow-y-auto scrollbar-hide">
        <div className="flex items-center gap-3 px-5 pt-5 pb-4">
          <button onClick={() => setStep("menu")} className="p-1" aria-label="Back to create options">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Go Live</h1>
            <p className="text-xs text-gray-400">Preview your stream before broadcasting</p>
          </div>
        </div>

        <div className="px-5 pb-6 flex flex-col gap-4">
          <div className="relative overflow-hidden rounded-2xl bg-black" style={{ aspectRatio: "16/9" }}>
            <video
              className="h-full w-full object-cover"
              src="https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
              poster="https://images.unsplash.com/photo-1570786032462-2efc3ca8fccd?w=1280&h=720&fit=crop&auto=format"
              autoPlay
              muted
              loop
              playsInline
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
            <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Audience</label>
            <div className="grid grid-cols-3 gap-2">
              {["Public", "Followers", "Private"].map((option) => (
                <button
                  key={option}
                  onClick={() => setVisibility(option)}
                  className="rounded-xl border py-2.5 text-xs font-semibold"
                  style={visibility === option ? { background: "#7c5cfc", borderColor: "#7c5cfc", color: "#fff" } : { borderColor: "#e5e7eb", color: "#4b5563" }}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <button
            disabled={!liveTitle.trim()}
            onClick={() => setIsLive((current) => !current)}
            className="w-full rounded-2xl py-3.5 text-sm font-semibold text-white transition-all disabled:opacity-40"
            style={{ background: isLive ? "#ef4444" : "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}
          >
            {isLive ? "End Stream" : "Start Live"}
          </button>
          {isLive && (
            <div className="rounded-2xl border border-red-100 bg-red-50 p-4 text-center">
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
      <div className="flex flex-col h-full bg-white items-center justify-center px-8">
        <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6" style={{ background: "#f3f0ff" }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7c5cfc" strokeWidth="1.5" strokeLinecap="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">Uploading…</h2>
        <p className="text-sm text-gray-400 mb-8 text-center">Sunday_Service_May2024.mp4</p>
        <div className="w-full h-2.5 rounded-full mb-3" style={{ background: "#f3f0ff" }}>
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{ width: `${uploadProgress}%`, background: "linear-gradient(90deg, #7c5cfc, #5b35d5)" }}
          />
        </div>
        <p className="text-sm font-semibold" style={{ color: "#7c5cfc" }}>{Math.round(uploadProgress)}%</p>
        {uploading && <p className="text-xs text-gray-400 mt-2">Processing video…</p>}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white overflow-y-auto scrollbar-hide">
      <div className="flex items-center gap-3 px-5 pt-5 pb-4 border-b" style={{ borderColor: "#f3f0ff" }}>
        <button onClick={() => setStep("menu")} className="p-1">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round">
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
        </button>
        <h1 className="text-xl font-bold text-gray-900">Upload Video</h1>
      </div>

      <div className="px-5 py-4 flex flex-col gap-4">
        {/* Thumbnail */}
        <div className="relative w-full rounded-2xl overflow-hidden" style={{ aspectRatio: "16/9", background: "#f3f0ff" }}>
          <img src="https://images.unsplash.com/photo-1769755409781-9e8924c57362?w=800&h=450&fit=crop&auto=format" alt="Thumbnail" className="w-full h-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.3)" }}>
            <span className="text-white text-sm font-semibold bg-black/50 px-4 py-2 rounded-xl">Change thumbnail</span>
          </div>
        </div>

        {/* Fields */}
        <Field label="Title" value={title} onChange={setTitle} placeholder="Walking in God's Purpose" />
        <Field label="Description" value={description} onChange={setDescription} placeholder="A message about discovering and fulfilling God's purpose for your life." multiline />

        {/* Category */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Category</label>
          <div className="flex flex-wrap gap-2">
            {["Sermons", "Worship", "Bible Study", "Testimony", "Prayer"].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                style={category === c ? { background: "#7c5cfc", color: "#fff" } : { background: "#f3f0ff", color: "#7c5cfc" }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Tags */}
        <Field label="Tags" value="" onChange={() => {}} placeholder="Faith, Purpose, God's Plan" />

        {/* Visibility */}
        <div>
          <label className="text-xs font-semibold text-gray-600 mb-1.5 block">Visibility</label>
          <div className="flex gap-2">
            {["Public", "Followers", "Private"].map((v) => (
              <button
                key={v}
                onClick={() => setVisibility(v)}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all border"
                style={visibility === v ? { background: "#7c5cfc", color: "#fff", borderColor: "#7c5cfc" } : { background: "#fff", color: "#374151", borderColor: "#e5e7eb" }}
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
        <div className="flex gap-3 pt-2 pb-4">
          <button className="flex-1 py-3.5 rounded-2xl border font-semibold text-sm" style={{ borderColor: "#e5e7eb", color: "#374151" }}>
            Save Draft
          </button>
          <button
            onClick={onBack}
            className="flex-1 py-3.5 rounded-2xl font-semibold text-white text-sm"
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
      <label className="text-xs font-semibold text-gray-600 mb-1.5 block">{label}</label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className="w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none"
          style={{ borderColor: "#e5e7eb", background: "#fafafa" }}
          onFocus={(e) => (e.target.style.borderColor = "#7c5cfc")}
          onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
          style={{ borderColor: "#e5e7eb", background: "#fafafa" }}
          onFocus={(e) => (e.target.style.borderColor = "#7c5cfc")}
          onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
        />
      )}
    </div>
  );
}

function ToggleRow({ label, defaultOn }: { label: string; defaultOn: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <button
        onClick={() => setOn(!on)}
        className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors"
        style={{ background: on ? "#7c5cfc" : "#e5e7eb" }}
      >
        <span
          className="inline-block h-5 w-5 rounded-full bg-white shadow transition-transform"
          style={{ transform: on ? "translateX(22px)" : "translateX(2px)" }}
        />
      </button>
    </div>
  );
}
