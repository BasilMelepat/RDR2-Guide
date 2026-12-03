import React, { useCallback, useEffect, useRef, useState } from "react";
import Ledger from "./Ledger.jsx";
import AuthForm from "./AuthForm.jsx";
import About from "./About.jsx";
import * as api from "./api.js";
import { readLocal, writeLocal, isDirty, setDirty } from "./storage.js";

const GUEST = "frontier-ledger-guest";
const getGuest = () => { try { return localStorage.getItem(GUEST) === "1"; } catch { return false; } };
const setGuestFlag = (v) => { try { v ? localStorage.setItem(GUEST, "1") : localStorage.removeItem(GUEST); } catch { /* ignore */ } };

export default function App() {
  const [phase, setPhase] = useState("boot"); // boot | ready
  const [user, setUser] = useState(null);
  const [note, setNote] = useState("");
  const [guest, setGuest] = useState(getGuest());
  const [showAuth, setShowAuth] = useState(false);
  const [view, setView] = useState(location.hash === "#about" ? "about" : "ledger");
  const userRef = useRef(null);
  const timer = useRef(null);

  useEffect(() => {
    const onHash = () => setView(location.hash === "#about" ? "about" : "ledger");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const go = (v) => { location.hash = v === "about" ? "about" : ""; setView(v); window.scrollTo(0, 0); };

  // Decide what progress the tracker starts from, then show it.
  useEffect(() => {
    (async () => {
      try {
        const { user: u } = await api.getMe();
        setUser(u); userRef.current = u;
        if (isDirty()) {
          await api.putProgress(readLocal());   // changes made offline win
          setDirty(false);
        } else {
          const { checked } = await api.getProgress();
          writeLocal(checked);
        }
        setNote("Synced to your account.");
      } catch (e) {
        if (e.status !== 401 && userRef.current) setNote("Offline. Changes sync when you reconnect.");
      }
      setPhase("ready");
    })();
  }, []);

  const push = useCallback(async () => {
    if (!userRef.current) return;
    try {
      await api.putProgress(readLocal());
      setDirty(false);
      setNote("Synced to your account.");
    } catch (e) {
      if (e.status === 401) { setUser(null); userRef.current = null; setNote("Session expired. Sign in again."); return; }
      setDirty(true);
      setNote("Offline. Changes sync when you reconnect.");
    }
  }, []);

  // Save after the tracker reports a change.
  useEffect(() => {
    const onChange = () => {
      if (!userRef.current) return;
      setDirty(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(push, 800);
    };
    const onOnline = () => { if (userRef.current && isDirty()) push(); };
    window.addEventListener("ledger:change", onChange);
    window.addEventListener("online", onOnline);
    return () => { window.removeEventListener("ledger:change", onChange); window.removeEventListener("online", onOnline); };
  }, [push]);

  // Called by the form after a successful sign in or sign up.
  async function authed() {
    const { checked } = await api.mergeProgress(readLocal()); // keep this device's ticks, add saved ones
    writeLocal(checked);
    setDirty(false);
    setGuestFlag(false);
    window.location.reload();                                  // restart the tracker with the merged ticks
  }

  async function signOut() {
    try { await api.logout(); } catch { /* ignore */ }
    setDirty(false);
    setUser(null); userRef.current = null;
    setNote("");
  }

  function openSignIn() { setShowAuth(true); setView("ledger"); }

  function skip() { setGuestFlag(true); setGuest(true); setShowAuth(false); }

  if (phase === "boot") return <p className="boot">Loading the ledger&hellip;</p>;

  const gated = !user && (!guest || showAuth);
  const hideLedger = gated || view === "about";

  return (
    <>
      {gated && (
        <main className="gate">
          <p className="eyebrow">Red Dead Redemption 2 &middot; Completionist guide</p>
          <h1>Frontier Ledger</h1>
          <p>Create an account to keep your progress on every device, or skip and keep it on this device only. You can sign in later from the bar at the top.</p>
          <AuthForm onDone={authed} onSkip={skip} />
        </main>
      )}
      {!gated && view === "about" && (
        <About user={user} guest={guest} note={note} onSignIn={openSignIn} onSignOut={signOut} onBack={() => go("ledger")} />
      )}
      {/* The tracker stays mounted so its state survives; it is only hidden. */}
      <div hidden={hideLedger}>
        <div className="acct">
          <div className="acct-in">
            {user ? (
              <>
                <span className="acct-name">{user.name || user.email}</span>
                <button type="button" onClick={signOut}>Sign out</button>
              </>
            ) : (
              <>
                <button type="button" onClick={openSignIn}>Sign in / Sign up</button>
                <span className="acct-note">Guest mode. Progress is saved on this device.</span>
              </>
            )}
            {note && <span className="acct-note" role="status">{note}</span>}
            <span className="spacer" />
            <button type="button" onClick={() => go("about")}>About</button>
          </div>
        </div>
        <Ledger />
      </div>
    </>
  );
}
