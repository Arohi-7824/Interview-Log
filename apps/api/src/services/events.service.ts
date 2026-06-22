import { prisma } from "../lib/prisma";
import type { CreateEventInput, UpdateEventInput } from "@interview/types";

export async function getEventsByCompany(companyId: string) {
  return prisma.event.findMany({
    where: { companyId },
    orderBy: { scheduledAt: "asc" },
  });
}

export async function createEvent(data: CreateEventInput) {
  return prisma.event.create({ data });
}

export async function updateEvent(id: string, data: UpdateEventInput) {
  return prisma.event.update({ where: { id }, data });
}

export async function deleteEvent(id: string) {
  return prisma.event.delete({ where: { id } });
}

export async function markEventComplete(id: string) {
  return prisma.event.update({
    where: { id },
    data: {
      status: "COMPLETED",
      completedAt: new Date(),
    },
  });
}
