import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    location: { type: String, trim: true },
    status: {
      type: String,
      enum: ["saved", "applied", "interviewing", "offer", "rejected"],
      default: "saved",
    },
    contactName: { type: String, required: true },
    contactEmail: { type: String },
    minimumSalary: { type: String },
    maximumSalary: { type: String },
    jobUrl: { type: String },
    appliedAt: { type: Date },
    followUpAt: { type: Date },
  },
  { timestamps: true },
);

export default mongoose.model("Application", applicationSchema);
