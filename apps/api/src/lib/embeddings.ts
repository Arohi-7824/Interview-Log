// nomic-embed-text has a ~2048 token context limit
// ~4 chars per token, so cap at 8000 chars (~2000 tokens) to be safe
function truncateForEmbedding(text: string, maxChars = 4000): string {
  if (text.length <= maxChars) return text;
  return text.slice(0, maxChars);
}

export async function generateEmbedding(text: string): Promise<number[]> {
  const truncated = truncateForEmbedding(text);
  const response = await fetch("http://localhost:11434/api/embeddings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "nomic-embed-text",
      prompt: truncated,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Ollama embedding failed: ${error}`);
  }

  const data = await response.json();
  const embedding = data.embedding;

  if (!Array.isArray(embedding) || embedding.length !== 768) {
    throw new Error(
      `Unexpected embedding shape: got ${Array.isArray(embedding) ? embedding.length : typeof embedding} dims, expected 768`
    );
  }

  return embedding;
}

export function formatVector(embedding: number[]): string {
  return `[${embedding.join(",")}]`;
}

