import mongoose from "mongoose";

// The one profile per person, shared by every guide (RDR2, GTA VI, and later ones).
// Progress is not stored here: each guide has its own collection (rdr2-progress, gta6-progress, ...).
const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    name: { type: String, trim: true, maxlength: 60 },
    passwordHash: { type: String, required: true, select: false }
  },
  { timestamps: true, collection: "users" }
);

export default mongoose.models.User || mongoose.model("User", userSchema);
