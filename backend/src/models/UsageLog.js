const mongoose = require("mongoose");

const usageLogSchema = new mongoose.Schema(
  {
    apiId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Api",
      required: true,
    },
    apiKey: {
      type: String,
      required: true,
    },
    endpoint: {
      type: String,
    },
    method: {
      type: String,
    },
    status: {
      type: Number,
    },
    latency: {
      type: Number, // in ms
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("UsageLog", usageLogSchema);
