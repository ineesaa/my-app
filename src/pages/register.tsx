import RegisterForm from "../components/RegisterForm/RegisterForm";

export default function RegisterPage() {
  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #f7f6f3; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
      <main style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", padding: "2rem" }}>
        <div style={{ width: "100%", maxWidth: 440, background: "#fff", border: "1px solid #e2e0d9", borderRadius: 16, padding: "2rem" }}>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: "#1a1a2e", marginBottom: 6, letterSpacing: "-0.03em" }}>Create account</h1>
          <p style={{ fontSize: 14, color: "#7a7870", marginBottom: "1.75rem" }}>Get started for free — no credit card needed.</p>
          <RegisterForm />
        </div>
      </main>
    </>
  );
}
