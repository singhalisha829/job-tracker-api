import mongoose from "mongoose";

const activitySchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: true,
      index: true,
    },
    fromStatus: {
      type: String,
      enum: ["saved", "applied", "interviewing", "offer", "rejected"],
    },
    toStatus: {
      type: String,
      enum: ["saved", "applied", "interviewing", "offer", "rejected"],
    },
  },
  { timestamps: true },
);

export default mongoose.model("Activity", activitySchema);
