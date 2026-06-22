import { prisma } from "../lib/prisma";
import { generateEmbedding, formatVector } from "../lib/embeddings";
import type { CreateCompanyInput, UpdateCompanyInput } from "@interview/types";

export async function getAllCompanies() {
  return prisma.company.findMany({
    include: {
      events: { orderBy: { createdAt: "desc" } },
      contacts: true,
      notes: { orderBy: { createdAt: "desc" } },
    },
    orderBy: { updatedAt: "desc" },
  });
}

export async function getCompanyById(id: string) {
  return prisma.company.findUnique({
    where: { id },
    include: {
      events: { orderBy: { scheduledAt: "asc" } },
      contacts: true,
      notes: { orderBy: { createdAt: "desc" } },
    },
  });
}

export async function createCompany(data: CreateCompanyInput) {
  let jdEmbedding: string | undefined;

  if (data.jobDescription) {
    const embedding = await generateEmbedding(data.jobDescription);
    jdEmbedding = formatVector(embedding);
  }

  return prisma.$executeRawUnsafe(
    `
    INSERT INTO companies (id, name, role, team, location, stage, priority, referral, "jobUrl", "jobDescription", "jdEmbedding", "createdAt", "updatedAt")
    VALUES (gen_random_uuid(), $1, $2, $3, $4, $5::"Stage", $6::"Priority", $7, $8, $9, $10::vector, now(), now())
    RETURNING *
    `,
    data.name,
    data.role,
    data.team ?? null,
    data.location ?? null,
    data.stage ?? "APPLIED",
    data.priority ?? "MEDIUM",
    data.referral ?? null,
    data.jobUrl ?? null,
    data.jobDescription ?? null,
    jdEmbedding ?? null
  );
}

export async function createCompanySimple(data: CreateCompanyInput) {
  const { jobDescription, ...rest } = data;

  const company = await prisma.company.create({
    data: {
      ...rest,
      jobDescription,
    },
  });

  // embed job description separately if provided
  if (jobDescription) {
    const embedding = await generateEmbedding(jobDescription);
    const vector = formatVector(embedding);
    await prisma.$executeRawUnsafe(
      `UPDATE companies SET "jdEmbedding" = $1::vector WHERE id = $2`,
      vector,
      company.id
    );
  }

  return company;
}

export async function updateCompany(id: string, data: UpdateCompanyInput) {
  const company = await prisma.company.update({
    where: { id },
    data,
  });

  // re-embed if job description changed
  if (data.jobDescription) {
    const embedding = await generateEmbedding(data.jobDescription);
    const vector = formatVector(embedding);
    await prisma.$executeRawUnsafe(
      `UPDATE companies SET "jdEmbedding" = $1::vector WHERE id = $2`,
      vector,
      company.id
    );
  }

  return company;
}

export async function deleteCompany(id: string) {
  return prisma.company.delete({ where: { id } });
}

export async function getDashboardData() {
  const now = new Date();
  const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const [overdue, upcoming, awaitingResponse, recentlyAdded] =
    await Promise.all([
      // overdue — deadline passed, still pending
      prisma.event.findMany({
        where: {
          status: "PENDING",
          deadline: { lt: now },
        },
        include: { company: true },
        orderBy: { deadline: "asc" },
      }),

      // due in next 7 days
      prisma.event.findMany({
        where: {
          status: "PENDING",
          OR: [
            { deadline: { gte: now, lte: in7Days } },
            { scheduledAt: { gte: now, lte: in7Days } },
          ],
        },
        include: { company: true },
        orderBy: { deadline: "asc" },
      }),

      // followups sent, waiting to hear back
      prisma.event.findMany({
        where: {
          type: "FOLLOWUP",
          status: "COMPLETED",
          company: { stage: { notIn: ["OFFER", "REJECTED", "WITHDRAWN"] } },
        },
        include: { company: true },
        orderBy: { completedAt: "desc" },
        take: 10,
      }),

      // companies added in last 7 days
      prisma.company.findMany({
        where: { createdAt: { gte: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000) } },
        orderBy: { createdAt: "desc" },
        take: 5,
      }),
    ]);

  return { overdue, upcoming, awaitingResponse, recentlyAdded };
}
