import { z } from "zod";

export const EventTypeEnum = z.enum([
  "APPLICATION",
  "OA",
  "RECRUITER_CALL",
  "INTERVIEW",
  "FOLLOWUP",
  "OFFER",
  "REJECTION",
]);

export const EventStatusEnum = z.enum(["PENDING", "COMPLETED", "MISSED"]);

export const CreateEventSchema = z.object({
  companyId: z.string().cuid(),
  type: EventTypeEnum,
  status: EventStatusEnum.optional(),
  scheduledAt: z.coerce.date().optional(),
  deadline: z.coerce.date().optional(),
  completedAt: z.coerce.date().optional(),
  roundNumber: z.number().int().positive().optional(),
  platform: z.string().optional(),
  interviewers: z.array(z.string()).optional(),
  notes: z.string().optional(),
  prepNotes: z.string().optional(),
});

export const UpdateEventSchema = CreateEventSchema.partial();

export type EventType = z.infer<typeof EventTypeEnum>;
export type EventStatus = z.infer<typeof EventStatusEnum>;
export type CreateEventInput = z.infer<typeof CreateEventSchema>;
export type UpdateEventInput = z.infer<typeof UpdateEventSchema>;