import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: true,
      index: true,
    },
    roundName: { type: String, required: true },
    date: { type: Date, required: true },
    time: { type: String },
    mode: {
      type: String,
      enum: ["video", "phone", "in person"],
      default: "video",
    },
    outcome: {
      type: String,
      enum: [
        "scheduled",
        "awaiting result",
        "passed",
        "not cleared",
        "cancelled",
      ],
      default: "scheduled",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Interview", interviewSchema);
