import React from "react";
import Icon from "./icons.jsx";

const items = [
  { id: "ledger", label: "Checklist", icon: "checklist" },
  { id: "compendium", label: "Completion", icon: "compendium" },
  { id: "account", label: "Account", icon: "person" },
  { id: "about", label: "About", icon: "info" }
];

export default function Nav({ view, onGo }) {
  return (
    <nav className="nav" aria-label="Main">
      <span className="rail-logo" aria-hidden="true"><img src="/icons/favicon.svg" alt="" width="54" height="54" draggable="false" /></span>
      {items.map((it) => (
        <button key={it.id} type="button" aria-label={it.label} className={view === it.id ? "on" : ""} aria-current={view === it.id ? "page" : undefined} onClick={() => onGo(it.id)}>
          <span className="pill"><Icon name={it.icon} size={24} active={view === it.id} /></span>
          <span className="lbl">{it.label}</span>
        </button>
      ))}
    </nav>
  );
}
