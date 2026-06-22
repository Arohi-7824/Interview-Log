import Groq from "groq-sdk";

if (!process.env.GROQ_API_KEY) {
  throw new Error("GROQ_API_KEY is missing from .env");
}

export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const EMAIL_PARSER_PROMPT = `
You are an AI assistant that extracts structured recruiting information from recruiter emails.

Given a recruiter email, extract the following and respond ONLY with valid JSON — no markdown, no explanation:

{
  "companyName": "string — company name",
  "eventType": "one of: APPLICATION | OA | RECRUITER_CALL | INTERVIEW | FOLLOWUP | OFFER | REJECTION",
  "scheduledAt": "ISO 8601 datetime or null",
  "deadline": "ISO 8601 datetime or null",
  "recruiterName": "string or null",
  "recruiterEmail": "email string or null",
  "platform": "e.g. HackerRank, Codility, Zoom, or null",
  "notes": "any other relevant info or null",
  "confidence": 0.0 to 1.0
}

Rules:
- If you cannot determine a field, set it to null
- confidence reflects how certain you are about the extraction
- eventType must be exactly one of the enum values above
- dates must be ISO 8601 format
`;
