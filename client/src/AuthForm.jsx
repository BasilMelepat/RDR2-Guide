import React, { useState } from "react";
import * as api from "./api.js";

export default function AuthForm({ onDone, onSkip }) {
  const [mode, setMode] = useState("signin"); // signin | signup
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const up = mode === "signup";

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { user } = up ? await api.signUp(name, email, password) : await api.signIn(email, password);
      await onDone(user);
    } catch (err) {
      setError(err.status ? err.message : "Could not reach the server. Check your connection.");
      setBusy(false);
    }
  }

  return (
    <form className="auth" onSubmit={submit} noValidate>
      <div className="auth-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={!up} onClick={() => { setMode("signin"); setError(""); }}>Sign in</button>
        <button type="button" role="tab" aria-selected={up} onClick={() => { setMode("signup"); setError(""); }}>Sign up</button>
      </div>
      {up && (
        <label>Name (optional)
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60} />
        </label>
      )}
      <label>Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
      </label>
      <label>Password{up ? " (8 or more characters)" : ""}
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={up ? "new-password" : "current-password"} minLength={up ? 8 : undefined} maxLength={72} required />
      </label>
      {error && <p className="auth-error" role="alert">{error}</p>}
      <div className="gate-actions">
        <button type="submit" className="primary" disabled={busy}>{busy ? "One moment..." : up ? "Create account" : "Sign in"}</button>
        {onSkip && <button type="button" onClick={onSkip}>Skip for now</button>}
      </div>
    </form>
  );
}
