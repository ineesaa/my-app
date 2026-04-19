"use client";
import { useState } from "react";
import { useRegisterForm } from "../../hooks/useRegisterForm";
import type { FormField } from "../../hooks/useRegisterForm";

const EyeOpen = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EyeOff = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

export default function RegisterForm() {
  const { form, errors, apiError, loading, success, update, submit } = useRegisterForm();
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [activeTab, setActiveTab] = useState<"signup" | "login">("signup");

  if (success) {
    return (
      <div style={s.success} role="status" aria-live="polite">
        <div style={s.successIconWrap}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2D8F5E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,13 2,6"/>
          </svg>
        </div>
        <h2 style={s.successTitle}>Check your email</h2>
        <p style={s.successSub}>
          We sent a confirmation link to <strong>{form.email}</strong>.
          Click it to activate your account.
        </p>
      </div>
    );
  }

  const fields: { key: FormField; label: string; type: string; placeholder: string; autocomplete: string }[] = [
    { key: "name",     label: "Full name",       type: "text",     placeholder: "Alex Johnson",       autocomplete: "name" },
    { key: "email",    label: "Email address",    type: "email",    placeholder: "alex@example.com",   autocomplete: "email" },
    { key: "password", label: "Password",         type: "password", placeholder: "Min. 8 characters", autocomplete: "new-password" },
    { key: "confirm",  label: "Confirm password", type: "password", placeholder: "Repeat password",   autocomplete: "new-password" },
  ];

  return (
    <div>
      <div style={s.tabs} role="tablist">
        <button role="tab" aria-selected={activeTab === "signup"} style={{ ...s.tab, ...(activeTab === "signup" ? s.tabActive : {}) }} onClick={() => setActiveTab("signup")}>Sign up</button>
        <button role="tab" aria-selected={activeTab === "login"} style={{ ...s.tab, ...(activeTab === "login" ? s.tabActive : {}) }} onClick={() => setActiveTab("login")}>Log in</button>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); submit(); }} noValidate aria-label="Registration form" style={s.form}>
        {apiError && <div style={s.apiError} role="alert">{apiError}</div>}

        {fields.map(({ key, label, type, placeholder, autocomplete }) => {
          const isPassword = key === "password" || key === "confirm";
          const revealed = key === "password" ? showPwd : showConfirm;
          const toggle = key === "password" ? () => setShowPwd((v) => !v) : () => setShowConfirm((v) => !v);
          const errId = `${key}-err`;
          return (
            <div key={key} style={s.field}>
              <label htmlFor={key} style={s.label}>{label}</label>
              <div style={{ position: "relative" }}>
                <input
                  id={key}
                  type={isPassword ? (revealed ? "text" : "password") : type}
                  autoComplete={autocomplete}
                  aria-required
                  aria-invalid={!!errors[key]}
                  aria-describedby={errors[key] ? errId : undefined}
                  value={form[key]}
                  onChange={(e) => update(key)(e.target.value)}
                  placeholder={placeholder}
                  style={{ ...s.input, ...(errors[key] ? s.inputErr : {}), ...(isPassword ? { paddingRight: 44 } : {}) }}
                />
                {isPassword && (
                  <button type="button" onClick={toggle} aria-label={revealed ? `Hide ${label}` : `Show ${label}`} style={s.toggle}>
                    {revealed ? <EyeOff /> : <EyeOpen />}
                  </button>
                )}
              </div>
              {errors[key] && <span id={errId} style={s.errMsg} role="alert">{errors[key]}</span>}
            </div>
          );
        })}

        <button type="submit" disabled={loading} aria-busy={loading} style={{ ...s.btn, ...(loading ? s.btnDisabled : {}) }}>
          {loading ? <span style={s.spinner} /> : "Create account"}
        </button>
      </form>

      <p style={s.footer}>
        Already have an account?{" "}
        <a href="#" style={s.footerLink} onClick={(e) => { e.preventDefault(); setActiveTab("login"); }}>Sign in</a>
      </p>
    </div>
  );
}

const s: Record<string, React.CSSProperties> = {
  tabs:            { display: "flex", gap: 4, background: "#f0efe9", borderRadius: 10, padding: 3, marginBottom: "1.5rem" },
  tab:             { flex: 1, height: 34, border: "none", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer", background: "transparent", color: "#7a7870", transition: "all .15s", fontFamily: "inherit" },
  tabActive:       { background: "#fff", color: "#1a1a2e", boxShadow: "0 1px 3px rgba(0,0,0,.07)" },
  form:            { display: "flex", flexDirection: "column", gap: "1.1rem" },
  field:           { display: "flex", flexDirection: "column", gap: 5 },
  label:           { fontSize: 13, fontWeight: 500, color: "#1a1a2e" },
  input:           { height: 44, padding: "0 14px", border: "1px solid #e2e0d9", borderRadius: 10, fontSize: 14, color: "#1a1a2e", outline: "none", width: "100%", boxSizing: "border-box", fontFamily: "inherit" },
  inputErr:        { borderColor: "#d94f3d" },
  toggle:          { position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#7a7870", display: "flex", alignItems: "center", padding: 0, lineHeight: 1 },
  errMsg:          { fontSize: 12, color: "#d94f3d" },
  apiError:        { background: "#fdf2f0", border: "1px solid #f5c5bd", borderRadius: 10, padding: "12px 14px", fontSize: 13, color: "#d94f3d" },
  btn:             { height: 46, background: "#4f6ef7", color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", marginTop: 4, fontFamily: "inherit" },
  btnDisabled:     { background: "#a0aeff", cursor: "not-allowed" },
  spinner:         { width: 20, height: 20, border: "2.5px solid rgba(255,255,255,.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin .7s linear infinite", display: "inline-block" },
  success:         { textAlign: "center", padding: "2rem 1rem" },
  successIconWrap: { width: 56, height: 56, background: "#e9f7f0", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem" },
  successTitle:    { fontSize: 22, fontWeight: 700, color: "#1a1a2e", margin: "0 0 8px" },
  successSub:      { fontSize: 14, color: "#7a7870", lineHeight: 1.6 },
  footer:          { textAlign: "center", fontSize: 13, color: "#7a7870", marginTop: "1.25rem" },
  footerLink:      { color: "#4f6ef7", textDecoration: "none", fontWeight: 500 },
};
