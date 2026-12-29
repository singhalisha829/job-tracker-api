import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: true,
      index: true,
    },
    note: { type: String, required: true },
  },
  { timestamps: true },
);

export default mongoose.model("Note", noteSchema);
