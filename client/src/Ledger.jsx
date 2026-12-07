import React, { useEffect, useRef } from "react";
import markup from "./ledgerMarkup.html?raw";

// Hosts the tracker. The tracker engine is a plain script that renders into this
// markup, reads its starting ticks from localStorage and announces every change
// with a "ledger:change" event, which App turns into a save to the server.
export default function Ledger({ name, mode }) {
  const host = useRef(null);
  useEffect(() => {
    if (!host.current || host.current.dataset.ready) return;
    host.current.dataset.ready = "1";
    document.body.dataset.mode = mode || "story";
    host.current.innerHTML = markup;
    const s = document.createElement("script");
    s.src = "/ledger-engine.js";
    document.body.appendChild(s);
  }, []);
  useEffect(() => {
    if (window.ledgerMode) window.ledgerMode(mode);
  }, [mode]);
  useEffect(() => {
    document.body.dataset.rider = name || "";
    if (window.ledgerGreet) window.ledgerGreet();
  }, [name]);
  return <div ref={host} />;
}
