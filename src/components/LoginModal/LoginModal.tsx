import React, { useState, useEffect } from "react";
import "./LoginModal.css";

type Role = "patient" | "doctor" | "pathologist";

export interface LoginPayload {
  role: Role;
  identifier: string;
  password?: string;
  remember?: boolean;
}

interface Props {
  open: boolean;
  onClose(): void;
  onLogin?(payload: LoginPayload): void;
  brandName?: string;      // e.g. "PulsePathology" or "Aarogya 24/7"
  logoSrc?: string;        // optional path to logo image
}

const generateMathCaptcha = () => {
  const a = Math.floor(Math.random() * 8) + 1;
  const b = Math.floor(Math.random() * 8) + 1;
  return { question: `${a} + ${b} = ?`, answer: String(a + b) };
};

export default function LoginModal({ open, onClose, onLogin, brandName = "PulsePathology", logoSrc }: Props) {
  const [usePhone, setUsePhone] = useState(false);
  const [role, setRole] = useState<Role>("patient");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [captcha, setCaptcha] = useState(() => generateMathCaptcha());
  const [captchaAttempt, setCaptchaAttempt] = useState("");

  // close on Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) return alert("Enter email or mobile.");
    // password optional when OTP flow used; keep check for demo
    if (!password.trim()) return alert("Enter password.");
    if (captchaAttempt.trim() !== captcha.answer) return alert("Captcha incorrect.");
    onLogin?.({ role, identifier, password, remember });
    onClose();
  };

  const handleOtp = () => {
    if (!identifier.trim()) return alert("Enter mobile to receive OTP.");
    // demo: replace with real OTP flow
    alert("OTP sent (demo) to: " + identifier);
  };

  return (
    <div className="am-overlay" role="dialog" aria-modal="true" onMouseDown={onClose}>
      <div className="am-modal" onMouseDown={(e) => e.stopPropagation()}>
        <button className="am-close" onClick={onClose} aria-label="Close">×</button>

        <div className="am-header am-header-flex">
          <div className="am-brand">
            {logoSrc ? (
              <img src={logoSrc} alt={`${brandName} logo`} className="am-logo-large" />
            ) : (
              <div className="am-logo-text">{brandName}</div>
            )}
            <div className="am-subtitle">Secure patient portal — access your reports</div>
          </div>
        </div>

        <form className="am-body" onSubmit={handleSubmit}>
          {/* Role + email/phone toggle */}
          <div className="am-role-row">
            <div className="am-role-pill-row" role="tablist" aria-label="Select role">
              <button
                type="button"
                className={`am-role-pill ${role === "patient" ? "active" : ""}`}
                onClick={() => setRole("patient")}
              >Patient</button>
              <button
                type="button"
                className={`am-role-pill ${role === "doctor" ? "active" : ""}`}
                onClick={() => setRole("doctor")}
              >Doctor</button>
              <button
                type="button"
                className={`am-role-pill ${role === "pathologist" ? "active" : ""}`}
                onClick={() => setRole("pathologist")}
              >Pathologist</button>
            </div>

            <label className="am-switch-label">
              <input
                type="checkbox"
                checked={usePhone}
                onChange={() => {
                  setUsePhone((s) => !s);
                  setIdentifier("");
                }}
              />
              <span>{usePhone ? "Phone" : "Email"}</span>
            </label>
          </div>

          {/* Identifier */}
          <div className="am-field">
            <label>{usePhone ? "Mobile number" : "Email address"}</label>
            <input
              type={usePhone ? "tel" : "email"}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={usePhone ? "+91 98765 43210" : "you@example.com"}
            />
          </div>

          {/* Password */}
          <div className="am-field">
            <label>Password</label>
            <div className="am-pass-row">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
              <button type="button" className="am-show-btn" onClick={() => setShowPassword((s) => !s)}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {/* Captcha */}
          <div className="am-field am-captcha-row">
            <label>Prove you're human</label>
            <div className="am-captcha-inner">
              <div className="am-captcha-question">{captcha.question}</div>
              <input
                value={captchaAttempt}
                onChange={(e) => setCaptchaAttempt(e.target.value)}
                placeholder="Answer"
              />
              <button
                type="button"
                className="am-refresh"
                onClick={() => {
                  setCaptcha(generateMathCaptcha());
                  setCaptchaAttempt("");
                }}
                title="Refresh captcha"
              >↻</button>
            </div>
          </div>

          <div className="am-row-between">
            <label className="am-remember">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              Remember me
            </label>
            <a href="/forgot" className="am-forgot">Forgot?</a>
          </div>

          <button className="am-primary" type="submit">LOGIN</button>

          <button type="button" className="am-otp" onClick={handleOtp}>
            Send OTP
          </button>

          <div className="am-or">or</div>

          {/* Social buttons row */}
          <div className="am-social-row">
            <button type="button" className="am-social" onClick={() => alert("Google login (demo)")}>
              <span className="am-icon">G</span> Continue with Google
            </button>
            <button type="button" className="am-social" onClick={() => alert("Facebook login (demo)")}>
              <span className="am-icon">f</span> Continue with Facebook
            </button>
          </div>

          <div className="am-small-note">
            Don’t have an account? <a href="/register">Sign up</a>
          </div>
        </form>
      </div>
    </div>
  );
}
