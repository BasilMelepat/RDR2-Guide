import mongoose from "mongoose";

// One document per playthrough, so each one is saved on its own (for example Steam, Xbox or PlayStation).
// The account itself (email, name, password) lives in `users`, shared by every guide.
// Each guide keeps its own progress collection next to it.
const schema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, required: true },
    pid: { type: String, required: true },
    name: { type: String, required: true, maxlength: 30 },
    // Map of tick id -> true. Only ticked ids are stored.
    checked: { type: mongoose.Schema.Types.Mixed, default: {} },
    // The playthrough with the newest activeAt is the one the tracker shows.
    activeAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: null }
  },
  { collection: "rdr2-progress", minimize: false, timestamps: { createdAt: true, updatedAt: false } }
);
schema.index({ userId: 1, pid: 1 }, { unique: true });

export default mongoose.models.Rdr2Progress || mongoose.model("Rdr2Progress", schema);
