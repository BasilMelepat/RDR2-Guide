import "dotenv/config";
import app, { connectDb } from "./app.js";

for (const v of ["MONGODB_URI", "JWT_SECRET"]) {
  if (!process.env[v]) { console.error(`Missing ${v} in server/.env`); process.exit(1); }
}

const port = Number(process.env.PORT) || 5000;
connectDb().then(() => {
  app.listen(port, () => console.log(`Frontier Ledger API on http://localhost:${port}`));
}).catch((e) => { console.error("MongoDB connection failed:", e.message); process.exit(1); });
