import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";

const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));
const now = new Date();
const p = (n) => String(n).padStart(2, "0");
// Build number: BUILD_NUMBER from your CI if set, otherwise the build time as YYMMDD.HHMM (UTC).
const stamp = `${String(now.getUTCFullYear()).slice(2)}${p(now.getUTCMonth() + 1)}${p(now.getUTCDate())}.${p(now.getUTCHours())}${p(now.getUTCMinutes())}`;
let commit = "";
try { commit = execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); } catch { /* not a git repo */ }

export default defineConfig({
  plugins: [react()],
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILD_NUMBER__: JSON.stringify(process.env.BUILD_NUMBER || stamp),
    __BUILD_DATE__: JSON.stringify(now.toISOString()),
    __BUILD_COMMIT__: JSON.stringify(commit)
  },
  server: { port: 5173, proxy: { "/api": "http://localhost:5000" } }
});
