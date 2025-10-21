import mongoose from "mongoose";

const transcriptSchema = new mongoose.Schema({
  sessionId: { type: String, required: true },
  text: { type: String, default: "" },
  createdAt: { type: Date, default: Date.now },
  metadata: { type: Object, default: {} },
});

export const Transcript = mongoose.model("Transcript", transcriptSchema);
