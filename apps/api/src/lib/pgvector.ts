import { prisma } from "./prisma";
import { formatVector } from "./embeddings";

interface SimilarityResult {
  id: string;
  similarity: number;
}

export async function findSimilarCompanies(
  resumeEmbedding: number[],
  limit: number = 10
): Promise<{ companyId: string; similarity: number }[]> {
  const vector = formatVector(resumeEmbedding);

  const results = (await prisma.$queryRawUnsafe(
    `
    SELECT id, 1 - ("jdEmbedding" <=> $1::vector) AS similarity
    FROM companies
    WHERE "jdEmbedding" IS NOT NULL
    ORDER BY "jdEmbedding" <=> $1::vector
    LIMIT $2
    `,
    vector,
    limit
  )) as SimilarityResult[];

  return results.map((r: SimilarityResult) => ({
    companyId: r.id,
    similarity: r.similarity,
  }));
}
