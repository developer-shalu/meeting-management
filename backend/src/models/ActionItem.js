import mongoose from "mongoose";

const actionItemSchema = new mongoose.Schema(
  {
    task: {
      type: String,
      required: true,
    },

    assignee: {
      type: String,
      required: true,
    },

    dueDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "PENDING",
        "IN_PROGRESS",
        "COMPLETED",
      ],
      default: "PENDING",
    },

    citations: [String],

    meetingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Meeting",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "ActionItem",
  actionItemSchema
);