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
