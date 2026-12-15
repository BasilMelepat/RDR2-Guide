import React from "react";

const rows = [
  ["Version", __APP_VERSION__],
  ["Build number", __BUILD_NUMBER__],
  ["Built", new Date(__BUILD_DATE__).toLocaleString()],
  ...(__BUILD_COMMIT__ ? [["Commit", __BUILD_COMMIT__]] : [])
];

export default function About({ user, guest, note, onSignIn, onSignOut, onBack }) {
  return (
    <main className="page about">
      <h1 className="ptitle">About</h1>
      <p>Frontier Ledger is a chapter-by-chapter completionist checklist. Progress carries over from chapter to chapter and it works offline once installed.</p>

      <dl className="about-list">
        {rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        <div><dt>Account</dt><dd>{user ? (user.name ? `${user.name} (${user.email})` : user.email) : guest ? "Guest (this device only)" : "Not signed in"}</dd></div>
        <div><dt>Status</dt><dd>{user ? (note || "Synced to your account.") : "Progress is saved on this device."}</dd></div>
      </dl>

      <aside className="notice" role="note"><div className="nhead"><svg className="ic" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M13 9h-2V7h2m0 10h-2v-6h2m-1-9A10 10 0 0 0 2 12a10 10 0 0 0 10 10 10 10 0 0 0 10-10A10 10 0 0 0 12 2" /></svg><b>Unofficial and fan-made</b></div><ul className="nlist"><li>Not an official guide for Red Dead Redemption 2. It may contain mistakes or missing items, so double-check against the in-game compendium.</li><li>Red Dead Redemption 2 belongs to Rockstar Games, who are not affiliated with this app.</li><li>Character portraits from <a href="https://www.gtabase.com/red-dead-redemption-2/characters/" target="_blank" rel="noopener noreferrer">GTABase</a>.</li></ul></aside>

      <p className="sisternote">Your account works across our other guides too. Sign in with the same email and password.</p>
      <a className="sister" href="https://gta6-fullguide.vercel.app/" target="_blank" rel="noopener noreferrer">
        <img className="logo" src="/gta6-logo.svg" width="44" height="44" alt="" />
        <div><b>Try the GTA VI guide</b><span>The same kind of completion tracker for Grand Theft Auto VI.</span></div>
      </a>

      <a className="sister" href="https://bond-fullguide.vercel.app/" target="_blank" rel="noopener noreferrer">
        <img className="logo" src="/bond-logo.svg" width="44" height="44" alt="" />
        <div><b>Try the Bond guide</b><span>Another completion tracker from the same maker.</span></div>
      </a>

      <div className="gate-actions">
        {user
          ? <button type="button" onClick={onSignOut}>Sign out</button>
          : <button type="button" className="primary" onClick={onSignIn}>Sign in / Sign up</button>}
        <button type="button" onClick={onBack}>Back to the ledger</button>
      </div>
      <p className="credit">
        <svg className="ic" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
        Designed &amp; Cared by <b>Basil Melepat</b>
      </p>
    </main>
  );
}
