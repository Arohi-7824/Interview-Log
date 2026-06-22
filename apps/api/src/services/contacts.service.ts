import { prisma } from "../lib/prisma";
import type { CreateContactInput, UpdateContactInput } from "@interview/types";

export async function getContactsByCompany(companyId: string) {
  return prisma.contact.findMany({ where: { companyId } });
}

export async function createContact(data: CreateContactInput) {
  return prisma.contact.create({ data });
}

export async function updateContact(id: string, data: UpdateContactInput) {
  return prisma.contact.update({ where: { id }, data });
}

export async function deleteContact(id: string) {
  return prisma.contact.delete({ where: { id } });
}
