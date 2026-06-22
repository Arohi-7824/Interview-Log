import { z } from "zod";
import { EventTypeEnum } from "./event";

export const ParseEmailRequestSchema = z.object({
  emailText: z.string().min(1),
  companyId: z.string().cuid().optional(),
});

export const ParsedEmailSchema = z.object({
  companyName: z.string(),
  eventType: EventTypeEnum,
  scheduledAt: z.coerce.date().optional().nullable(),
  deadline: z.coerce.date().optional().nullable(),
  recruiterName: z.string().optional().nullable(),
  recruiterEmail: z.string().optional().nullable(),
  platform: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
  confidence: z.number().min(0).max(1),
});

export type ParseEmailRequest = z.infer<typeof ParseEmailRequestSchema>;
export type ParsedEmail = z.infer<typeof ParsedEmailSchema>;
