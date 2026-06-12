import Meeting from "../models/Meeting.js";

import {
  analyzeTranscript,
} from "../services/ai.service.js";

export const analyzeMeeting =
  async (req, res) => {
    try {
      console.log(
        "Analyze API Hit"
      );

      const meeting =
        await Meeting.findById(
          req.params.id
        );

      if (!meeting) {
        return res.status(404).json({
          success: false,
          message:
            "Meeting not found",
        });
      }

      const transcriptText =
        meeting.transcript
          .map(
            (item) =>
              `${item.speaker}: ${item.text}`
          )
          .join("\n");

      const analysis =
        await analyzeTranscript(
          transcriptText
        );

      let parsedAnalysis;

      try {
        parsedAnalysis =
          JSON.parse(analysis);
      } catch (error) {
        return res.status(500).json({
          success: false,
          message:
            "Invalid AI Response",
        });
      }

      meeting.analysis =
        parsedAnalysis;

      await meeting.save();

      res.status(200).json({
        success: true,
        message:
          "Analysis generated successfully",
        data: meeting.analysis,
      });

    } catch (error) {
      console.log(error);

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };