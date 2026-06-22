import { z } from "zod";

export const EmbedResumeRequestSchema = z.object({
  label: z.string().min(1),
  content: z.string().min(1),
});

export const MatchScoreSchema = z.object({
  companyId: z.string(),
  companyName: z.string(),
  role: z.string(),
  score: z.number().min(0).max(100), // cosine similarity scaled to 0-100
  summary: z.string().optional(),    // LLM generated match summary
});

export const ResumeMatchRequestSchema = z.object({
  resumeId: z.string().cuid(),
});

export type EmbedResumeRequest = z.infer<typeof EmbedResumeRequestSchema>;
export type MatchScore = z.infer<typeof MatchScoreSchema>;
export type ResumeMatchRequest = z.infer<typeof ResumeMatchRequestSchema>;