import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY
);

export const analyzeTranscript = async (
  transcript
) => {
  return JSON.stringify({
    summary: [
      {
        text:
          "Sprint planning meeting discussed release timeline",
        citations: [],
      },
    ],

    decisions: [
      {
        text:
          "Launch scheduled for next Friday",
        citations: [],
      },
    ],

    followUps: [
      {
        text:
          "Prepare release notes",
        citations: [],
      },
    ],

    actionItems: [
      {
        text:
          "Deploy application",
        citations: [],
      },
    ],
  });
};