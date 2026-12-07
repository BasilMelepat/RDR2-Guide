import React, { useEffect, useRef, useState } from "react";
import Icon from "./icons.jsx";
import AuthForm from "./AuthForm.jsx";

// The data card (export, import, reset, how it works) belongs to the tracker engine,
// which wires its buttons by id. Moving that same node here keeps every handler working,
// and it goes back to the tracker when this page closes.
function DataCard() {
  const slot = useRef(null);
  useEffect(() => {
    const el = document.querySelector(".foot");
    if (!el || !slot.current) return undefined;
    const parent = el.parentNode, next = el.nextSibling;
    slot.current.appendChild(el);
    return () => { if (parent) parent.insertBefore(el, next && next.parentNode === parent ? next : null); };
  }, []);
  return <div ref={slot} className="dataslot" />;
}

function NameEditor({ user, onRename }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(user.name || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function save(e) {
    e.preventDefault();
    setBusy(true); setError("");
    try { await onRename(value); setEditing(false); }
    catch (err) { setError(err.status ? err.message : "Could not reach the server. Check your connection."); }
    setBusy(false);
  }

  if (!editing) {
    return (
      <div className="who">
        <b>{user.name || "Frontier rider"}</b>
        <span>{user.email}</span>
        <button type="button" className="mini" onClick={() => { setValue(user.name || ""); setEditing(true); }}><Icon name="edit" size={16} /> Edit name</button>
      </div>
    );
  }
  return (
    <form className="who namedit" onSubmit={save}>
      <label>Your name
        <input type="text" value={value} onChange={(e) => setValue(e.target.value)} maxLength={60} autoComplete="name" autoFocus />
      </label>
      {error && <p className="auth-error" role="alert">{error}</p>}
      <div className="gate-actions">
        <button type="submit" className="primary" disabled={busy}>{busy ? "Saving..." : "Save"}</button>
        <button type="button" onClick={() => setEditing(false)}>Cancel</button>
      </div>
    </form>
  );
}

export default function Account({ user, note, offline, onDone, onSignOut, onRename }) {
  const [sure, setSure] = useState(false);
  useEffect(() => { if (!sure) return undefined; const t = setTimeout(() => setSure(false), 4000); return () => clearTimeout(t); }, [sure]);
  function confirmOut() { if (sure) onSignOut(); else setSure(true); }
  if (!user) {
    return (
      <main className="page">
        <h1 className="ptitle">Account</h1>
        <section className="panel">
          <div className="hero-ic"><Icon name="cloud" size={30} /></div>
          <h2>Keep your progress everywhere</h2>
          <p>You are using the ledger as a guest, so ticks are saved on this device only. Sign up or sign in to sync them across your devices. Ticks already on this device are kept.</p>
          <AuthForm onDone={onDone} />
        </section>
        <DataCard />
      </main>
    );
  }
  const initial = (user.name || user.email || "?").trim().charAt(0).toUpperCase();
  return (
    <main className="page">
      <h1 className="ptitle">Account</h1>
      <section className="panel profile">
        <div className="avatar" aria-hidden="true">{initial}</div>
        <NameEditor user={user} onRename={onRename} />
      </section>
      <section className="panel">
        <div className="row"><span className="row-ic"><Icon name="cloud" /></span><div><b>Sync</b><span>{offline ? "Offline. Changes sync when you reconnect." : note || "Synced to your account."}</span></div></div>
        <div className="row"><span className="row-ic"><Icon name="phone" /></span><div><b>This device</b><span>Progress is also kept here so the app works offline.</span></div></div>
      </section>
      <DataCard />
      <button type="button" className={"signout" + (sure ? " sure" : "")} onClick={confirmOut}>{sure ? "Tap again to sign out" : "Sign out"}</button>
    </main>
  );
}
