import { z } from "zod";

export const StageEnum = z.enum([
  "APPLIED",
  "OA",
  "PHONE_SCREEN",
  "TECHNICAL",
  "FINAL_ROUND",
  "OFFER",
  "REJECTED",
  "WITHDRAWN",
]);

export const PriorityEnum = z.enum(["LOW", "MEDIUM", "HIGH", "DREAM"]);

export const CreateCompanySchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  team: z.string().optional(),
  location: z.string().optional(),
  stage: StageEnum.optional(),
  priority: PriorityEnum.optional(),
  referral: z.string().optional(),
  jobUrl: z.string().url().optional(),
  jobDescription: z.string().optional(),
});

export const UpdateCompanySchema = CreateCompanySchema.partial();

export type Stage = z.infer<typeof StageEnum>;
export type Priority = z.infer<typeof PriorityEnum>;
export type CreateCompanyInput = z.infer<typeof CreateCompanySchema>;
export type UpdateCompanyInput = z.infer<typeof UpdateCompanySchema>;