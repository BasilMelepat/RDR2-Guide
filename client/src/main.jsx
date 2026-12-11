import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./ledger.css";
import "./theme.css";
import "./app.css";

createRoot(document.getElementById("root")).render(<App />);

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

// Animated splash: keep it up for a minimum time so the animation can play, then fade it out
(function () {
  const el = document.getElementById("splash");
  if (!el) return;
  const ver = document.createElement("small");
  ver.className = "sp-ver";
  ver.innerHTML = "Version " + __APP_VERSION__ + "<br>Fan-made, not affiliated with Rockstar Games";
  el.appendChild(ver);
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const minMs = reduce ? 300 : 2500;
  const start = window.__splashStart || performance.now();
  const hide = () => {
    el.classList.add("out");
    setTimeout(() => el.remove(), 800);
  };
  const go = () => setTimeout(hide, Math.max(0, minMs - (performance.now() - start)));
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go, { once: true });
})();
