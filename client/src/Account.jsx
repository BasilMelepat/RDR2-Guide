import React, { useEffect, useRef, useState } from "react";
import Icon from "./icons.jsx";
import AuthForm from "./AuthForm.jsx";

// The data card (export, import, reset, how it works) belongs to the tracker engine,
// which wires its buttons by id. Moving that same node here keeps every handler working,
// and it goes back to the tracker when this page closes.
function DataCard({ ptName }) {
  const slot = useRef(null);
  useEffect(() => {
    const el = document.querySelector(".foot");
    if (!el || !slot.current) return undefined;
    const parent = el.parentNode, next = el.nextSibling;
    slot.current.appendChild(el);
    return () => { if (parent) parent.insertBefore(el, next && next.parentNode === parent ? next : null); };
  }, []);
  useEffect(() => {
    // Say which playthrough Export, Import and Reset will act on.
    const note = document.getElementById("foot-pt");
    if (!note) return;
    note.hidden = !ptName;
    const b = note.querySelector("b");
    if (b) b.textContent = ptName || "";
  }, [ptName]);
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

const PRESETS = ["PC", "Xbox", "PlayStation"];

// One progress list per playthrough, for example Steam on PC and a second run on Xbox.
function Playthroughs({ pts, onSwitch, onAdd, onRename, onDelete }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [editId, setEditId] = useState("");
  const [editVal, setEditVal] = useState("");
  const [sureId, setSureId] = useState("");
  useEffect(() => { if (!sureId) return undefined; const t = setTimeout(() => setSureId(""), 4000); return () => clearTimeout(t); }, [sureId]);
  const list = pts.playthroughs;
  const full = list.length >= 4;

  async function run(key, fn) {
    setBusy(key); setError("");
    try { await fn(); return true; }
    catch (err) { setError(err.status ? err.message : "Could not reach the server. Check your connection."); return false; }
    finally { setBusy(""); }
  }
  const add = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (await run("add", () => onAdd(name.trim()))) { setName(""); setOpen(false); }
  };
  const saveName = async (e, id) => {
    e.preventDefault();
    if (await run(id, () => onRename(id, editVal))) setEditId("");
  };

  if (!list.length) return null;
  return (
    <section className="panel pts">
      <header className="pthead">
        <h2>Playthroughs</h2>
        <span className="ptcount">{list.length} of 4</span>
      </header>
      <p className="ptsub">Each one keeps its own progress, so a Steam save and an Xbox save never mix.</p>
      <ul className="ptlist">
        {list.map((p) => {
          const active = p.id === pts.activeId;
          if (editId === p.id) {
            return (
              <li key={p.id} className="pt editing">
                <form onSubmit={(e) => saveName(e, p.id)}>
                  <input type="text" value={editVal} onChange={(e) => setEditVal(e.target.value)} maxLength={30} aria-label="Playthrough name" autoFocus />
                  <button type="submit" className="mini" disabled={busy === p.id}>Save</button>
                  <button type="button" className="mini" onClick={() => setEditId("")}>Cancel</button>
                </form>
              </li>
            );
          }
          return (
            <li key={p.id} className={"pt" + (active ? " on" : "")}>
              <button type="button" className="ptpick" disabled={!!busy} aria-pressed={active} onClick={() => run("sw" + p.id, () => onSwitch(p.id))}>
                <span className="ptava" aria-hidden="true">{p.name.charAt(0).toUpperCase()}</span>
                <span className="ptname"><b>{p.name}</b><small>{active ? "Showing now" : "Tap to switch"}</small></span>
              </button>
              <div className="ptacts">
                <button type="button" className="ptbtn" aria-label={"Rename " + p.name} onClick={() => { setEditId(p.id); setEditVal(p.name); }}><Icon name="edit" size={18} /></button>
                {list.length > 1 && (
                  <button type="button" className={"ptbtn del" + (sureId === p.id ? " sure" : "")} disabled={!!busy}
                    aria-label={sureId === p.id ? "Tap again to delete " + p.name : "Delete " + p.name}
                    onClick={() => (sureId === p.id ? run("del" + p.id, () => onDelete(p.id)) : setSureId(p.id))}>
                    {sureId === p.id ? <span>Delete?</span> : <Icon name="trash" size={18} />}
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      {!full && !open && (
        <button type="button" className="ptnew" onClick={() => setOpen(true)}><Icon name="plus" size={20} />New playthrough</button>
      )}
      {!full && open && (
        <form className="ptadd" onSubmit={add}>
          <div className="ptlabel" id="pt-plat">Platform</div>
          <div className="ptplat" role="group" aria-labelledby="pt-plat">
            {PRESETS.filter((x) => !list.some((p) => p.name.toLowerCase() === x.toLowerCase())).map((x) => (
              <button type="button" key={x} className="ptchip" aria-pressed={name === x} onClick={() => setName(x)}>{x}</button>
            ))}
          </div>
          <label className="ptlabel">Or a name of your own
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} maxLength={30} placeholder="For example Steam Deck" />
          </label>
          <div className="ptgo">
            <button type="button" onClick={() => { setOpen(false); setName(""); setError(""); }}>Cancel</button>
            <button type="submit" className="primary" disabled={!!busy || !name.trim()}>{busy === "add" ? "Adding..." : "Add and switch"}</button>
          </div>
        </form>
      )}
      {error && <p className="auth-error" role="alert">{error}</p>}
    </section>
  );
}

export default function Account({ user, note, offline, onDone, onSignOut, onRename, pts, onSwitch, onAddPt, onRenamePt, onDeletePt }) {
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
      <Playthroughs pts={pts} onSwitch={onSwitch} onAdd={onAddPt} onRename={onRenamePt} onDelete={onDeletePt} />
      <DataCard ptName={(pts.playthroughs.find((p) => p.id === pts.activeId) || {}).name || ""} />
      <button type="button" className={"signout" + (sure ? " sure" : "")} onClick={confirmOut}>{sure ? "Tap again to sign out" : "Sign out"}</button>
    </main>
  );
}
