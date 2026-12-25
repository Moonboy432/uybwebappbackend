const mongoose = require("mongoose");

const loginHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    playerName: {
      type: String,
      required: true,
    },
    loginAt: {
      type: Date,
      default: Date.now,
      required: true,
    },
  },
  { timestamps: true },
);

loginHistorySchema.index({ loginAt: -1 });

module.exports = mongoose.model("LoginHistory", loginHistorySchema);
