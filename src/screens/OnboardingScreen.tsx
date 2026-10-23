import { useState } from "react";

interface Props {
  onComplete: () => void;
}

const interests = [
  "Sermons", "Worship", "Bible Study", "Testimonies", "Christian Music",
  "Podcasts", "Christian Films", "Devotionals", "Theology", "Prayer",
  "Youth", "Kids", "Missions", "Leadership", "Marriage & Family",
];

type Step = "welcome" | "signup" | "interests";
const STEP_ORDER: Step[] = ["welcome", "signup", "interests"];

export default function OnboardingScreen({ onComplete }: Props) {
  const [step, setStep] = useState<Step>("welcome");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [showPw, setShowPw] = useState(false);
  const [signupValues, setSignupValues] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [signupErrors, setSignupErrors] = useState<Partial<Record<keyof typeof signupValues, string>>>({});

  const toggleInterest = (i: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  const stepIndex = STEP_ORDER.indexOf(step);

  const submitSignup = () => {
    const errors: Partial<Record<keyof typeof signupValues, string>> = {};
    if (!signupValues.name.trim()) errors.name = "Enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signupValues.email)) {
      errors.email = "Enter a valid email address.";
    }
    if (signupValues.password.length < 8) {
      errors.password = "Password must be at least 8 characters.";
    }
    if (signupValues.confirmPassword !== signupValues.password) {
      errors.confirmPassword = "Passwords do not match.";
    }
    setSignupErrors(errors);
    if (Object.keys(errors).length === 0) setStep("interests");
  };

  const shell = "flex flex-col h-full px-6 overflow-y-auto scrollbar-hide";
  const shellStyle = { background: "var(--fs-bg)", color: "var(--fs-text)" } as const;

  if (step === "welcome") {
    return (
      <div key="welcome" className={`${shell} onboarding-step welcome-step pt-8 pb-6`} style={shellStyle}>
        <StepProgress index={stepIndex} />
        <div className="welcome-brand-panel flex flex-col items-center justify-center mb-8 fs-scale-in">
          <FaithStreamLogo size="md" />
          <p className="welcome-brand-tagline">Built for believers. Powered by faith.</p>
          <p className="welcome-brand-copy">
            Your place for meaningful Christian content, trusted communities, and shared growth.
          </p>
        </div>

        <div className="welcome-content flex-1 flex flex-col justify-center gap-6">
          <div className="fs-fade-down">
            <h1 className="text-3xl font-bold leading-tight mb-3" style={{ color: "var(--fs-text)" }}>
              Welcome to<br />
              <span style={{ color: "#7c5cfc" }}>FaithStream</span>
            </h1>
            <p className="text-base leading-relaxed" style={{ color: "var(--fs-text-2)" }}>
              A place to watch, share, connect and grow in faith together.
            </p>
          </div>

          <div className="welcome-feature-grid flex flex-col gap-4 fs-stagger">
            {[
              { icon: "watch", label: "Watch", desc: "Sermons, worship, teachings, podcasts & more." },
              { icon: "connect", label: "Connect", desc: "Chat with believers, join groups and grow together." },
              { icon: "collaborate", label: "Collaborate", desc: "Churches & ministries working together to impact the world." },
              { icon: "create", label: "Create", desc: "Upload, share and inspire through your content." },
            ].map((f) => (
              <div
                key={f.label}
                className="welcome-feature-card flex items-start gap-4 p-4 rounded-2xl fs-press"
                style={{ background: "var(--fs-surface)", border: "1px solid var(--fs-border-soft)" }}
              >
                <span className="welcome-feature-icon">
                  <WelcomeFeatureIcon type={f.icon} />
                </span>
                <div>
                  <p className="font-semibold text-sm" style={{ color: "var(--fs-text)" }}>{f.label}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--fs-text-2)" }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="welcome-actions flex flex-col gap-3 pt-6 fs-fade-up fs-delay-4">
          <button
            onClick={() => setStep("signup")}
            className="w-full py-4 rounded-2xl font-semibold text-white text-base fs-press"
            style={{ background: "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}
          >
            Get Started
          </button>
          <button
            onClick={onComplete}
            className="w-full py-4 rounded-2xl font-semibold text-base border-2 fs-press"
            style={{ color: "#7c5cfc", borderColor: "#7c5cfc", background: "transparent" }}
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  if (step === "signup") {
    const fields = [
      { key: "name", label: "Full Name", placeholder: "Mr Willz", type: "text" },
      { key: "email", label: "Email", placeholder: "mrwillz@example.com", type: "email" },
      { key: "password", label: "Password", placeholder: "••••••••", type: "password" },
      { key: "confirmPassword", label: "Confirm Password", placeholder: "••••••••", type: "password" },
    ] as const;
    return (
      <div key="signup" className={`${shell} onboarding-step signup-step pt-6 pb-6 relative`} style={shellStyle}>
        {/* decorative animated glow */}
        <div
          className="fs-float"
          aria-hidden
          style={{
            position: "absolute", top: -60, right: -40, width: 200, height: 200,
            borderRadius: "50%", filter: "blur(40px)", pointerEvents: "none",
            background: "radial-gradient(circle, rgba(124,92,252,0.35), transparent 70%)",
          }}
        />
        <StepProgress index={stepIndex} />
        <div className="signup-layout">
          <div className="signup-primary">
            <button
              onClick={() => setStep("welcome")}
              className="self-start p-1 fs-press fs-fade-down"
              aria-label="Back"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ color: "var(--fs-text-2)" }}>
                <path d="M19 12H5M12 5l-7 7 7 7" />
              </svg>
            </button>

            <div className="fs-fade-down">
              <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--fs-text)" }}>Create Account</h1>
              <p className="text-sm" style={{ color: "var(--fs-text-2)" }}>Join the FaithStream community</p>
            </div>

            <div className="signup-fields fs-stagger">
              {fields.map((f) => {
                const isPw = f.type === "password";
                const error = signupErrors[f.key];
                return (
                  <div key={f.label}>
                    <label className="text-xs font-semibold mb-1 block" style={{ color: "var(--fs-text-2)" }}>{f.label}</label>
                    <div className="relative">
                      <input
                        value={signupValues[f.key]}
                        onChange={(event) => {
                          const value = event.target.value;
                          setSignupValues((current) => ({ ...current, [f.key]: value }));
                          setSignupErrors((current) => ({ ...current, [f.key]: undefined }));
                        }}
                        type={isPw && showPw ? "text" : f.type}
                        placeholder={f.placeholder}
                        className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all"
                        style={{ borderColor: error ? "#ef4444" : "var(--fs-border)", background: "var(--fs-input-bg)", color: "var(--fs-text)" }}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? `${f.key}-error` : undefined}
                        onFocus={(e) => {
                          e.target.style.borderColor = "#7c5cfc";
                          e.target.style.boxShadow = "0 0 0 4px rgba(124,92,252,0.14)";
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = error ? "#ef4444" : "var(--fs-border)";
                          e.target.style.boxShadow = "none";
                        }}
                      />
                      {isPw && f.label === "Password" && (
                        <button
                          type="button"
                          onClick={() => setShowPw((s) => !s)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold fs-press"
                          style={{ color: "#7c5cfc" }}
                        >
                          {showPw ? "Hide" : "Show"}
                        </button>
                      )}
                    </div>
                    {error && (
                      <p id={`${f.key}-error`} role="alert" className="mt-1 text-[11px] font-medium" style={{ color: "#ef4444" }}>
                        {error}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="signup-secondary fs-fade-up fs-delay-3">
            <FaithStreamLogo size="sm" />
            <div>
              <p className="signup-secondary-title">A community built around faith.</p>
              <p className="signup-secondary-copy">Create your account to follow churches, save meaningful content, and connect with believers.</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px" style={{ background: "var(--fs-border)" }} />
              <span className="text-xs" style={{ color: "var(--fs-text-3)" }}>or continue with</span>
              <div className="flex-1 h-px" style={{ background: "var(--fs-border)" }} />
            </div>

            <div className="flex flex-col gap-3">
              <SocialButton icon="G" label="Continue with Google" />
              <SocialButton icon="" apple label="Continue with Apple" />
            </div>

            <p className="text-xs text-center" style={{ color: "var(--fs-text-3)" }}>
              By continuing you agree to our{" "}
              <span style={{ color: "#7c5cfc" }} className="font-medium">Terms of Service</span> and{" "}
              <span style={{ color: "#7c5cfc" }} className="font-medium">Privacy Policy</span>
            </p>
          </div>
        </div>

        <button
          onClick={submitSignup}
          className="signup-submit w-full py-4 rounded-2xl font-semibold text-white text-base fs-press fs-fade-up fs-delay-4"
          style={{ background: "linear-gradient(135deg, #7c5cfc, #5b35d5)" }}
        >
          Sign Up
        </button>
      </div>
    );
  }

  return (
    <div key="interests" className={`${shell} onboarding-step interests-step pt-6 pb-6`} style={shellStyle}>
      <StepProgress index={stepIndex} />
      <div className="mb-6 fs-fade-down">
        <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--fs-text)" }}>What are you interested in?</h1>
        <p className="text-sm" style={{ color: "var(--fs-text-2)" }}>
          Select topics to personalize your feed
          {selected.size > 0 && (
            <span style={{ color: "#7c5cfc" }} className="font-semibold"> · {selected.size} selected</span>
          )}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 flex-1 content-start fs-stagger">
        {interests.map((i) => {
          const on = selected.has(i);
          return (
            <button
              key={i}
              onClick={() => toggleInterest(i)}
              className="px-4 py-2 rounded-full text-sm font-medium fs-press"
              style={
                on
                  ? { background: "#7c5cfc", color: "#fff", boxShadow: "0 6px 18px rgba(124,92,252,0.35)" }
                  : { background: "var(--fs-chip)", color: "#7c5cfc" }
              }
            >
              {i}
            </button>
          );
        })}
      </div>

      <button
        onClick={onComplete}
        disabled={selected.size === 0}
        className="w-full py-4 rounded-2xl font-semibold text-white text-base mt-6 transition-all fs-press"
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

function StepProgress({ index }: { index: number }) {
  const dots = [0, 1, 2];
  return (
    <div className="flex items-center gap-1.5 justify-center mb-4 fs-fade-in">
      {dots.map((d) => (
        <span
          key={d}
          className="h-1.5 rounded-full transition-all duration-300"
          style={{
            width: d === index ? 22 : 7,
            background: d <= index ? "#7c5cfc" : "var(--fs-border)",
          }}
        />
      ))}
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
        style={{ width: sz, height: sz, background: "linear-gradient(135deg, #7c5cfc, #5b35d5)", boxShadow: "0 12px 30px rgba(124,92,252,0.4)" }}
      >
        <svg width={sz * 0.55} height={sz * 0.55} viewBox="0 0 24 24" fill="none">
          <line x1="12" y1="2" x2="12" y2="22" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <line x1="4" y1="8" x2="20" y2="8" stroke="white" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
      <span className={`${textSz} font-bold`} style={{ color: light ? "#fff" : "var(--fs-text)" }}>
        Faith<span style={{ color: light ? "#f5c518" : "#7c5cfc" }}>Stream</span>
      </span>
    </div>
  );
}

function WelcomeFeatureIcon({ type }: { type: string }) {
  if (type === "watch") {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m10 9 5 3-5 3V9z" />
      </svg>
    );
  }

  if (type === "connect") {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a3 3 0 0 1-3 3H8l-5 3V7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8Z" />
        <path d="M8 10h8M8 14h5" />
      </svg>
    );
  }

  if (type === "collaborate") {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="8" cy="8" r="3" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M2.5 20a5.5 5.5 0 0 1 11 0M13 18a4.5 4.5 0 0 1 8.5 2" />
      </svg>
    );
  }

  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

function SocialButton({ icon, label, apple }: { icon: string; label: string; apple?: boolean }) {
  return (
    <button
      className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border font-medium text-sm fs-press"
      style={{
        background: apple ? "#000" : "var(--fs-card)",
        borderColor: apple ? "#000" : "var(--fs-border)",
        color: apple ? "#fff" : "var(--fs-text)",
      }}
    >
      {apple ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff">
          <path d="M16.4 12.9c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.8-3.5.8s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.7 2.4 2.9 2.3 1.2-.1 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.9zM14.3 5.4c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.8 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.8-1.3z" />
        </svg>
      ) : (
        <span className="font-bold">{icon}</span>
      )}
      {label}
    </button>
  );
}
