import mongoose from "mongoose";

const urlSchema = new mongoose.Schema({
  shortId: { type: String, unique: true, index: true },
  originalUrl: { type: String, required: true },
  clicks: { type: Number, default: 0 },
  clickHistory: [{ at: Date }],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Url", urlSchema);
