import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    name: { type: String, trim: true, maxlength: 60 },
    passwordHash: { type: String, required: true, select: false },
    // Map of tick id -> true. Only ticked ids are stored.
    checked: { type: Map, of: Boolean, default: {} },
    progressUpdatedAt: { type: Date, default: null }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
