import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    module: {
      type: String,
      required: true,
      enum: [
        "phishing",
        "password",
        "wifi",
        "social",
        "sql",
        "xss",
        "idor",
        "misconfig",
        "ssrf",
      ],
    },

    score: {
      type: Number,
      default: 0,
    },

    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

// One module per user only once
progressSchema.index({ user: 1, module: 1 }, { unique: true });

const Progress =
  mongoose.models.Progress || mongoose.model("Progress", progressSchema);

export default Progress;
