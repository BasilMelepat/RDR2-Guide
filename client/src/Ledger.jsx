import React, { useEffect, useRef } from "react";
import markup from "./ledgerMarkup.html?raw";

// Hosts the tracker. The tracker engine is a plain script that renders into this
// markup, reads its starting ticks from localStorage and announces every change
// with a "ledger:change" event, which App turns into a save to the server.
function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
}

export default function Ledger({ name }) {
  const host = useRef(null);
  useEffect(() => {
    if (!host.current || host.current.dataset.ready) return;
    host.current.dataset.ready = "1";
    host.current.innerHTML = markup;
    const s = document.createElement("script");
    s.src = "/ledger-engine.js";
    document.body.appendChild(s);
  }, []);
  useEffect(() => {
    const g = document.getElementById("greet");
    const w = document.getElementById("who");
    if (g) g.textContent = greeting();
    if (w) w.textContent = name || "rider";
    const av = document.getElementById("avatar");
    if (av) {
      if (!av.dataset.def) av.dataset.def = av.innerHTML;
      av.classList.toggle("is-logo", !name);
      if (name) av.textContent = name.trim().charAt(0).toUpperCase();
      else av.innerHTML = av.dataset.def;
    }
  }, [name]);
  return <div ref={host} />;
}
