import { z } from "zod";

export const ContactRoleEnum = z.enum([
  "RECRUITER",
  "INTERVIEWER",
  "REFERRAL",
  "HR",
]);

export const CreateContactSchema = z.object({
  companyId: z.string().cuid(),
  name: z.string().min(1),
  email: z.string().email().optional(),
  linkedin: z.string().url().optional(),
  role: ContactRoleEnum.optional(),
  lastContactedAt: z.coerce.date().optional(),
});

export const UpdateContactSchema = CreateContactSchema.partial();

export type ContactRole = z.infer<typeof ContactRoleEnum>;
export type CreateContactInput = z.infer<typeof CreateContactSchema>;
export type UpdateContactInput = z.infer<typeof UpdateContactSchema>;
