import express, { Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

/* ---------------- MIDDLEWARE ---------------- */

app.use(
  cors({
    origin: "http://localhost:3000"
  })
);
app.use(express.json());

/* ---------------- TYPES ---------------- */

type AnalyzeRequestBody = {
  subject: string;
  student_input: string;
};

type AnalyzeResponseBody = {
  weak_topics: string[];
  explanations: string[];
  practice_questions: string[];
};

/* ---------------- MAIN API ---------------- */

app.post(
  "/analyze-learning-gap",
  async (
    req: Request<unknown, unknown, AnalyzeRequestBody>,
    res: Response
  ) => {
    const { subject, student_input } = req.body;

    // ✅ Validation
    if (!subject || !student_input) {
      return res.status(400).json({
        error: "Both 'subject' and 'student_input' are required."
      });
    }

    try {
      const relayWebhookUrl = process.env.RELAY_WEBHOOK_URL;

      if (!relayWebhookUrl) {
        return res.status(500).json({
          error: "Relay webhook URL not configured"
        });
      }

      // ✅ Send request to Relay
      const relayResponse = await axios.post(relayWebhookUrl, {
        subject,
        student_input
      });

      console.log("Raw Relay response:", JSON.stringify(relayResponse.data, null, 2));

      // ✅ Extract the data from various possible locations
      let responseData = relayResponse.data;

      // Try different possible wrapper keys
      const possibleKeys = ['output', 'result', 'data', 'response', 'body'];
      
      for (const key of possibleKeys) {
        if (responseData[key] && typeof responseData[key] === 'object') {
          console.log(`Found data in '${key}' field`);
          responseData = responseData[key];
          break;
        }
      }

      console.log("Extracted data:", JSON.stringify(responseData, null, 2));

      // ✅ Normalize the response
      const normalizedResponse: AnalyzeResponseBody = {
        weak_topics: Array.isArray(responseData.weak_topics) 
          ? responseData.weak_topics 
          : Array.isArray(responseData.weakTopics)
          ? responseData.weakTopics
          : [],
        explanations: Array.isArray(responseData.explanations) 
          ? responseData.explanations 
          : [],
        practice_questions: Array.isArray(responseData.practice_questions) 
          ? responseData.practice_questions 
          : Array.isArray(responseData.practiceQuestions)
          ? responseData.practiceQuestions
          : []
      };

      console.log("Normalized response:", normalizedResponse);

      // ✅ Check if we have any data
      if (
        normalizedResponse.weak_topics.length === 0 &&
        normalizedResponse.explanations.length === 0 &&
        normalizedResponse.practice_questions.length === 0
      ) {
        console.warn("⚠️  Warning: All arrays are empty!");
        console.warn("Full response structure:", JSON.stringify(relayResponse.data, null, 2));
        
        return res.status(500).json({
          error: "No data returned from Relay",
          details: "The workflow completed but returned empty arrays. Check your Relay 'Return Response' configuration.",
          raw_response: relayResponse.data
        });
      }

      return res.json(normalizedResponse);
    } catch (error: any) {
      console.error("❌ Relay error:", error?.response?.data || error.message);

      return res.status(500).json({
        error: "Failed to analyze learning gap using AI agent.",
        details: error?.response?.data || error.message
      });
    }
  }
);

/* ---------------- HEALTH CHECK ---------------- */

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

/* ---------------- START SERVER ---------------- */

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});