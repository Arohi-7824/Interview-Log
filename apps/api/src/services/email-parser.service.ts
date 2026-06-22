import { groq, EMAIL_PARSER_PROMPT } from "../lib/grqo";
import { ParsedEmailSchema } from "@interview/types";
import type { ParsedEmail } from "@interview/types";

export async function parseRecruiterEmail(
  emailText: string
): Promise<ParsedEmail> {
  const completion = await groq.chat.completions.create({
    model: "llama-3.1-8b-instant",
    messages: [
      { role: "system", content: EMAIL_PARSER_PROMPT },
      { role: "user", content: emailText },
    ],
    temperature: 0.1, // low temp for structured extraction
    max_tokens: 512,
  });

  const raw = completion.choices[0]?.message?.content;

  if (!raw) {
    throw new Error("No response from Groq");
  }

  // strip any accidental markdown fences
  const cleaned = raw.replace(/```json|```/g, "").trim();

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    throw new Error(`Groq returned invalid JSON: ${cleaned}`);
  }

  const result = ParsedEmailSchema.safeParse(parsed);

  if (!result.success) {
    throw new Error(`Invalid parsed email shape: ${result.error.message}`);
  }

  return result.data;
}
