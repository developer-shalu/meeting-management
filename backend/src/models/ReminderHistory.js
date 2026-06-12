import mongoose from "mongoose";
const reminderHistorySchema =
  new mongoose.Schema(
    {
      actionItemId: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "ActionItem",
      },

      sentAt: {
        type: Date,
        default: Date.now,
      },

      message: {
        type: String,
      },
    },
    {
      timestamps: true,
    }
  );

module.exports = mongoose.model(
  "ReminderHistory",
  reminderHistorySchema
);