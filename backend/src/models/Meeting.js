import mongoose from "mongoose";
const transcriptSchema = new mongoose.Schema(
  {
    timestamp: {
      type: String,
      required: true,
    },

    speaker: {
      type: String,
      required: true,
    },

    text: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const meetingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    participants: [
      {
        type: String,
        required: true,
      },
    ],

    meetingDate: {
      type: Date,
      required: true,
    },

    transcript: [transcriptSchema],

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    analysis: {
      summary: [
        {
          text: String,
          citations: [String],
        },
      ],

      decisions: [
        {
          text: String,
          citations: [String],
        },
      ],

      followUps: [
        {
          text: String,
          citations: [String],
        },
      ],
      actionItems: [
        {
          text: String,
          citations: [String],
        },
      ],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Meeting", meetingSchema);