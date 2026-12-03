import React from "react";

const rows = [
  ["Version", __APP_VERSION__],
  ["Build number", __BUILD_NUMBER__],
  ["Built", new Date(__BUILD_DATE__).toLocaleString()],
  ...(__BUILD_COMMIT__ ? [["Commit", __BUILD_COMMIT__]] : [])
];

export default function About({ user, guest, note, onSignIn, onSignOut, onBack }) {
  return (
    <main className="gate about">
      <p className="eyebrow">Red Dead Redemption 2 &middot; Completionist guide</p>
      <h1>About</h1>
      <p>Frontier Ledger is a chapter-by-chapter completionist checklist. Progress carries over from chapter to chapter, and it works offline once installed.</p>

      <dl className="about-list">
        {rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        <div><dt>Account</dt><dd>{user ? (user.name ? `${user.name} (${user.email})` : user.email) : guest ? "Guest (this device only)" : "Not signed in"}</dd></div>
        <div><dt>Status</dt><dd>{user ? (note || "Synced to your account.") : "Progress is saved on this device."}</dd></div>
      </dl>

      <div className="gate-actions">
        {user
          ? <button type="button" className="primary" onClick={onSignOut}>Sign out</button>
          : <button type="button" className="primary" onClick={onSignIn}>Sign in / Sign up</button>}
        <button type="button" onClick={onBack}>Back to the ledger</button>
      </div>
    </main>
  );
}
