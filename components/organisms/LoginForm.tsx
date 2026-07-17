"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setSubmitting(false);

    if (result?.error) {
      setError("E-mailadres of wachtwoord klopt niet.");
      return;
    }
    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <div className="vp-root" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: "var(--white)",
          border: "1px solid var(--border)",
          borderRadius: 10,
          padding: "28px 32px",
          width: 340,
          boxShadow: "0 4px 20px rgba(0,0,0,.08)",
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 700, color: "var(--navy)", marginBottom: 4 }}>
          Pré<span style={{ color: "var(--orange)" }}>con</span> — Verbeterplanning
        </div>
        <div style={{ fontSize: 11.5, color: "var(--muted)", marginBottom: 20 }}>
          Inloggen om te kunnen bewerken
        </div>

        <div className="wijzig-field" style={{ marginBottom: 12 }}>
          <label htmlFor="login-email">E-mailadres</label>
          <input
            id="login-email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="wijzig-field" style={{ marginBottom: 16 }}>
          <label htmlFor="login-password">Wachtwoord</label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && (
          <div style={{ color: "var(--red)", fontSize: 11.5, marginBottom: 12 }}>{error}</div>
        )}

        <button type="submit" className="btn" style={{ width: "100%" }} disabled={submitting}>
          {submitting ? "Bezig…" : "Inloggen"}
        </button>
      </form>
    </div>
  );
}
