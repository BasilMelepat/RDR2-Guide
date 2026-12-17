import React, { useCallback, useEffect, useRef, useState } from "react";
import Ledger from "./Ledger.jsx";
import AuthForm from "./AuthForm.jsx";
import About from "./About.jsx";
import Account from "./Account.jsx";
import Nav from "./Nav.jsx";
import Icon from "./icons.jsx";
import * as api from "./api.js";
import { readLocal, writeLocal, isDirty, setDirty, getPt, setPt, clearView } from "./storage.js";

const GUEST = "frontier-ledger-guest";
const getGuest = () => { try { return localStorage.getItem(GUEST) === "1"; } catch { return false; } };
const setGuestFlag = (v) => { try { v ? localStorage.setItem(GUEST, "1") : localStorage.removeItem(GUEST); } catch { /* ignore */ } };
const viewFromHash = () => (location.hash === "#about" ? "about" : location.hash === "#account" ? "account" : location.hash === "#compendium" ? "compendium" : "ledger");

export default function App() {
  const [phase, setPhase] = useState("boot"); // boot | ready
  const [user, setUser] = useState(null);
  const [note, setNote] = useState("");
  const [offline, setOffline] = useState(false);
  const [toast, setToast] = useState("");
  const [guest, setGuest] = useState(getGuest());
  const [pts, setPts] = useState({ activeId: "", playthroughs: [] });
  const [view, setView] = useState(viewFromHash());
  const userRef = useRef(null);
  const modeRef = useRef("story");
  if (view === "compendium") modeRef.current = "compendium"; else if (view === "ledger") modeRef.current = "story";
  const ledgerMode = modeRef.current;
  const timer = useRef(null);
  const toastTimer = useRef(null);

  const say = useCallback((text) => {
    setToast(text);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  }, []);

  useEffect(() => {
    const onHash = () => setView(viewFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const go = (v) => { location.hash = v === "ledger" ? "" : v; setView(v); window.scrollTo(0, 0); };

  // Decide what progress the tracker starts from, then show it.
  useEffect(() => {
    (async () => {
      try {
        const { user: u } = await api.getMe();
        setUser(u); userRef.current = u;
        const saved = await api.getProgress();
        setPts({ activeId: saved.activeId, playthroughs: saved.playthroughs });
        if (isDirty() && getPt() && saved.playthroughs.some((p) => p.id === getPt())) {
          await api.putProgress(readLocal(), getPt());   // changes made offline win
          setDirty(false);
          if (getPt() !== saved.activeId) {
            await api.setActivePlaythrough(getPt());
            setPts({ activeId: getPt(), playthroughs: saved.playthroughs });
          }
        } else {
          setPt(saved.activeId);
          writeLocal(saved.checked);
          setDirty(false);
        }
        setNote("Synced to your account.");
      } catch (e) {
        if (e.status !== 401 && userRef.current) setOffline(true);
      }
      setPhase("ready");
    })();
  }, []);

  const push = useCallback(async () => {
    if (!userRef.current) return;
    try {
      await api.putProgress(readLocal(), getPt());
      setDirty(false);
      setOffline(false);
      setNote("Synced to your account.");
    } catch (e) {
      if (e.status === 401) { setUser(null); userRef.current = null; say("Session expired. Sign in again."); return; }
      setDirty(true);
      setOffline(true);
    }
  }, [say]);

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
    const { checked, activeId } = await api.mergeProgress(readLocal()); // keep this device's ticks, add saved ones
    setPt(activeId);
    writeLocal(checked);
    setDirty(false);
    setGuestFlag(false);
    location.hash = "";
    window.location.reload();                                  // restart the tracker with the merged ticks
  }

  async function signOut() {
    try { await api.logout(); } catch { /* ignore */ }
    setDirty(false); setPt("");
    setUser(null); userRef.current = null;
    setPts({ activeId: "", playthroughs: [] });
    setNote(""); setOffline(false);
    setGuestFlag(true); setGuest(true);
    say("Signed out. Progress stays on this device.");
  }

  async function rename(name) {
    const { user: u } = await api.updateName(name);
    setUser(u); userRef.current = u;
    say("Name updated.");
  }

  // Playthroughs: the tracker keeps its ticks in memory, so changing the active one restarts it.
  function restartWith(res) {
    setPt(res.activeId);
    writeLocal(res.checked);
    clearView();
    setDirty(false);
    window.location.reload();
  }
  async function switchTo(id) {
    if (id === pts.activeId) return;
    clearTimeout(timer.current);
    if (isDirty()) await api.putProgress(readLocal(), getPt());   // save what was ticked first
    restartWith(await api.setActivePlaythrough(id));
  }
  async function addPlaythrough(name) {
    clearTimeout(timer.current);
    if (isDirty()) await api.putProgress(readLocal(), getPt());
    restartWith(await api.addPlaythrough(name));
  }
  async function renamePlaythrough(id, name) {
    const res = await api.renamePlaythrough(id, name);
    setPts({ activeId: res.activeId, playthroughs: res.playthroughs });
    say("Playthrough renamed.");
  }
  async function removePlaythrough(id) {
    clearTimeout(timer.current);
    if (isDirty() && id !== pts.activeId) await api.putProgress(readLocal(), getPt());
    const res = await api.deletePlaythrough(id);
    if (id === pts.activeId) { restartWith(res); return; }
    setPts({ activeId: res.activeId, playthroughs: res.playthroughs });
    say("Playthrough deleted.");
  }

  function skip() { setGuestFlag(true); setGuest(true); }

  if (phase === "boot") return <p className="boot">Loading the ledger&hellip;</p>;

  if (!user && !guest) {
    return (
      <main className="gate">
        <div className="logo big" aria-hidden="true"><img src="/icons/favicon.svg" alt="" width="64" height="64" draggable="false" /></div>
        <p className="eyebrow">Red Dead Redemption 2</p>
        <h1>Frontier Ledger</h1>
        <p className="lead">Create an account to keep your progress on every device or skip and keep it on this device only. You can sign in later from the Account tab.</p>
        <AuthForm onDone={authed} onSkip={skip} />
      </main>
    );
  }

  return (
    <>
      {/* The tracker stays mounted so its state survives; it is only hidden. */}
      <div hidden={view !== "ledger" && view !== "compendium"} className="view"><Ledger mode={ledgerMode} ptName={user ? ((pts.playthroughs.find((p) => p.id === pts.activeId) || {}).name || "") : ""} playthrough={pts.playthroughs.length > 1 ? (pts.playthroughs.find((p) => p.id === pts.activeId) || {}).name : ""} name={user ? (user.name || user.email.split("@")[0]) : ""} /></div>
      {view === "account" && (
        <div className="view">
          <Account user={user} note={note} offline={offline} onDone={authed} onSignOut={signOut} onRename={rename} pts={pts} onSwitch={switchTo} onAddPt={addPlaythrough} onRenamePt={renamePlaythrough} onDeletePt={removePlaythrough} />
        </div>
      )}
      {view === "about" && (
        <div className="view">
          <About user={user} guest={guest} note={offline ? "Offline. Changes sync when you reconnect." : note} onSignIn={() => go("account")} onSignOut={signOut} onBack={() => go("ledger")} />
        </div>
      )}
      <div className={"toast" + (toast ? " show" : "")} role="status" aria-live="polite">{toast}</div>
      <Nav view={view} onGo={go} />
    </>
  );
}
