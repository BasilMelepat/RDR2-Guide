import mongoose from "mongoose";

// One document per account. The account itself (email, name, password) lives in `users`,
// shared by every guide. Each guide keeps its own progress collection next to it.
const schema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, unique: true },
    // Map of tick id -> true. Only ticked ids are stored.
    checked: { type: mongoose.Schema.Types.Mixed, default: {} },
    updatedAt: { type: Date, default: null }
  },
  { collection: "rdr2-progress", minimize: false, timestamps: { createdAt: true, updatedAt: false } }
);

export default mongoose.models.Rdr2Progress || mongoose.model("Rdr2Progress", schema);
